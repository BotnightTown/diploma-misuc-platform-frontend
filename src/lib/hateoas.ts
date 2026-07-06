import axios, { AxiosRequestConfig } from "axios";

export type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

export interface HateoasLink {
  rel: string;
  href: string;
  method: HttpMethod;
}

export interface HateoasResponse<T> {
  data: T;
  _links: HateoasLink[];
}

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

export function getAccessToken(): string | null {
  return (
    localStorage.getItem("access_token") ??
    sessionStorage.getItem("access_token")
  );
}

export function setAccessToken(token: string, remember: boolean) {
  // ВИПРАВЛЕНО (#2/#5): чистимо протилежне сховище, щоб не лишався застарілий токен,
  // який getAccessToken() підхопить першим при наступному читанні
  if (remember) {
    localStorage.setItem("access_token", token);
    sessionStorage.removeItem("access_token");
  } else {
    sessionStorage.setItem("access_token", token);
    localStorage.removeItem("access_token");
  }
}

function updateAccessTokenInPlace(token: string) {
  const remember = localStorage.getItem("access_token") !== null;
  setAccessToken(token, remember);
}

export function clearAccessToken() {
  localStorage.removeItem("access_token");
  sessionStorage.removeItem("access_token");
}

apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let isRefreshing = false;
let refreshWaiters: Array<(token: string | null) => void> = [];

function subscribeToRefresh(callback: (token: string | null) => void) {
  refreshWaiters.push(callback);
}

function notifyRefreshWaiters(token: string | null) {
  refreshWaiters.forEach((callback) => callback(token));
  refreshWaiters = [];
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    // ВИПРАВЛЕНО: додано /auth/logout — 401 при виході (протухлий access token)
    // не повинен тригерити авто-рефреш і повтор запиту
    const isAuthRoute =
      originalRequest?.url?.includes("/auth/refresh") ||
      originalRequest?.url?.includes("/auth/login") ||
      originalRequest?.url?.includes("/auth/logout");

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !isAuthRoute
    ) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          subscribeToRefresh((newToken) => {
            if (newToken) {
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              resolve(apiClient(originalRequest));
            } else {
              reject(error);
            }
          });
        });
      }

      isRefreshing = true;

      try {
        const response =
          await apiClient.post<HateoasResponse<{ access_token: string }>>(
            "/api/auth/refresh",
          );
        const newAccessToken = response.data.data.access_token;

        updateAccessTokenInPlace(newAccessToken);
        notifyRefreshWaiters(newAccessToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        notifyRefreshWaiters(null);
        clearAccessToken();
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);

export function findLink(
  links: HateoasLink[] | undefined,
  rel: string,
): HateoasLink | undefined {
  return links?.find((link) => link.rel === rel);
}

export async function followLink<T = unknown>(
  link: HateoasLink,
  body?: unknown,
  config?: AxiosRequestConfig,
): Promise<HateoasResponse<T>> {
  const response = await apiClient.request<HateoasResponse<T>>({
    url: link.href,
    method: link.method,
    data: body,
    ...config,
  });
  return response.data;
}

export async function followRel<T = unknown>(
  links: HateoasLink[] | undefined,
  rel: string,
  body?: unknown,
): Promise<HateoasResponse<T>> {
  const link = findLink(links, rel);
  if (!link) {
    throw new Error(`HATEOAS link with rel "${rel}" not found`);
  }
  return followLink<T>(link, body);
}

export { apiClient };
