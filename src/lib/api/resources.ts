import { apiClient } from "./client";
import { followRel, type HateoasResponse } from "./hateoas";
import type { ArtistDTO } from "@/types/ArtistTypes";
import type { PlaylistDTO } from "@/types/PlaylistTypes";
import type { TrackDTO } from "@/types/TrackTypes";
import type { UserType } from "@/types/UserTypes";

export interface ArtistsListResponse {
  artists: ArtistDTO[];
  pagination: { page: number; limit: number; total: number; totalPages: number };
}

export const artistsApi = {
  getAll: async () =>
    (await apiClient.get<HateoasResponse<ArtistsListResponse>>("/api/artists")).data,
  getById: async (id: number) =>
    (await apiClient.get<HateoasResponse<ArtistDTO>>(`/api/artists/${id}`)).data,
};

export const tracksApi = {
  getById: async (id: number) =>
    (await apiClient.get<HateoasResponse<TrackDTO>>(`/api/tracks/${id}`)).data,
};

export const playlistsApi = {
  getById: async (id: number) =>
    (await apiClient.get<HateoasResponse<PlaylistDTO>>(`/api/playlists/${id}`)).data,
  getTracks: (playlist: HateoasResponse<PlaylistDTO>) =>
    followRel<TrackDTO[]>(playlist._links, "tracks"),
};

export const usersApi = {
  getById: async (id: number) =>
    (await apiClient.get<HateoasResponse<UserType>>(`/api/users/${id}`)).data,
};
