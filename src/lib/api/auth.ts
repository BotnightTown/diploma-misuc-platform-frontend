import { apiClient, clearAccessToken, getAccessToken, setAccessToken } from "./client";
import type { HateoasResponse } from "./hateoas";
import type { UserType } from "@/types/UserTypes";

export interface LoginInput {
  identifier: FormDataEntryValue | null;
  password: string;
  remember: boolean;
}
export interface RegisterInput {
  username: FormDataEntryValue | null;
  email: FormDataEntryValue | null;
  password: string;
  bio: FormDataEntryValue | null;
}
export interface LoginResponse extends HateoasResponse<UserType> {
  access_token: string;
}

export const authApi = {
  async login(input: LoginInput) {
    return (await apiClient.post<LoginResponse>("/api/auth/login", input)).data;
  },
  async register(input: RegisterInput) {
    return (await apiClient.post("/api/auth/register", input)).data;
  },
  async me() {
    return (await apiClient.get<HateoasResponse<UserType>>("/api/auth/me")).data;
  },
  async logout() {
    const access_token = getAccessToken();
    if (access_token) await apiClient.post("/api/auth/logout", { access_token });
    clearAccessToken();
  },
  persistSession: setAccessToken,
  clearSession: clearAccessToken,
  hasSession: () => getAccessToken() !== null,
};
