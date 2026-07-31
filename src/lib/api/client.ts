import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const ACCESS_TOKEN_KEY = "access_token";

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

function storage() {
  return typeof window === "undefined" ? null : window;
}

export function getAccessToken(): string | null {
  const browser = storage();
  if (!browser) return null;
  return (
    browser.localStorage.getItem(ACCESS_TOKEN_KEY) ??
    browser.sessionStorage.getItem(ACCESS_TOKEN_KEY)
  );
}

export function setAccessToken(token: string, remember: boolean) {
  const browser = storage();
  if (!browser) return;

  const target = remember ? browser.localStorage : browser.sessionStorage;
  const other = remember ? browser.sessionStorage : browser.localStorage;
  target.setItem(ACCESS_TOKEN_KEY, token);
  other.removeItem(ACCESS_TOKEN_KEY);
}

export function clearAccessToken() {
  const browser = storage();
  browser?.localStorage.removeItem(ACCESS_TOKEN_KEY);
  browser?.sessionStorage.removeItem(ACCESS_TOKEN_KEY);
}

function updateAccessToken(token: string) {
  const browser = storage();
  setAccessToken(token, browser?.localStorage.getItem(ACCESS_TOKEN_KEY) !== null);
}

apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token) config.headers.set("Authorization", `Bearer ${token}`);
  return config;
});

interface RetryableRequest extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

let refreshPromise: Promise<string> | null = null;

async function refreshAccessToken() {
  const response = await apiClient.post<{ data: { access_token: string } }>(
    "/api/auth/refresh",
    undefined,
    {
      headers: { "x-skip-auth-refresh": "true" },
    },
  );
  const token = response.data.data.access_token;
  updateAccessToken(token);
  return token;
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const request = error.config as RetryableRequest | undefined;
    const skipRefresh = request?.headers?.get("x-skip-auth-refresh") === "true";

    if (error.response?.status !== 401 || !request || request._retry || skipRefresh) {
      return Promise.reject(error);
    }

    request._retry = true;
    try {
      refreshPromise ??= refreshAccessToken().finally(() => {
        refreshPromise = null;
      });
      const token = await refreshPromise;
      request.headers.set("Authorization", `Bearer ${token}`);
      return apiClient.request(request);
    } catch (refreshError) {
      clearAccessToken();
      return Promise.reject(refreshError);
    }
  },
);
