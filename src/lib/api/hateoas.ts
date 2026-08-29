import type { AxiosRequestConfig } from "axios";
import { apiClient } from "./client";

export type HttpMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

export interface HateoasLink {
  rel: string;
  href: string;
  method: HttpMethod;
}

export interface MetaLinks {
  total: number;
  page: number;
  limit: number;
  totalPages?: number;
}

export interface HateoasResponse<T> {
  data: T;
  _links: HateoasLink[];
  meta?: MetaLinks;
}

export function findLink(links: HateoasLink[] | undefined, rel: string) {
  return links?.find((link) => link.rel === rel);
}

export async function followLink<T>(
  link: HateoasLink,
  body?: unknown,
  config?: AxiosRequestConfig,
): Promise<HateoasResponse<T>> {
  const response = await apiClient.request<HateoasResponse<T>>({
    ...config,
    url: link.href,
    method: link.method,
    data: body,
  });
  return response.data;
}

export async function followRel<T>(links: HateoasLink[] | undefined, rel: string, body?: unknown) {
  const link = findLink(links, rel);
  if (!link) throw new Error(`HATEOAS link with rel "${rel}" not found`);
  return followLink<T>(link, body);
}
