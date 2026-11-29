import { apiClient } from "./client";
import { type HateoasResponse } from "./hateoas";
import type { ArtistDTO } from "@/types/ArtistTypes";
import type { PlaylistDTO, PlaylistTrackItem } from "@/types/PlaylistTypes";
import type { TrackDTO } from "@/types/TrackTypes";
import type { RelationshipType, UserType } from "@/types/UserTypes";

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
  getPlaylistTracksCount: async (playlistId: number) =>
    (
      await apiClient.get<HateoasResponse<PlaylistTrackItem[]>>(
        `/api/playlists/${playlistId}/tracks?limit=1`,
      )
    ).data.meta?.total,
};

export const usersApi = {
  getById: async (id: number) =>
    (await apiClient.get<HateoasResponse<UserType>>(`/api/users/${id}`)).data,

  getFollowing: async (userId: number) =>
    (await apiClient.get<HateoasResponse<UserType[]>>(`/api/users/${userId}/following?limit=1`))
      .data.data,
  getFollowers: async (userId: number) =>
    (await apiClient.get<HateoasResponse<UserType[]>>(`/api/users/${userId}/followers?limit=1`))
      .data.data,
  getFollowingCount: async (userId: number) =>
    (await apiClient.get<HateoasResponse<UserType[]>>(`/api/users/${userId}/following?limit=1`))
      .data.meta?.total ?? 0,
  getFollowersCount: async (userId: number) =>
    (await apiClient.get<HateoasResponse<UserType[]>>(`/api/users/${userId}/followers?limit=1`))
      .data.meta?.total ?? 0,
  getRelationship: async (userId: number, otherUserId: number) =>
    (
      await apiClient.get<HateoasResponse<RelationshipType>>(
        `/api/users/${userId}/relationship/${otherUserId}`,
      )
    ).data,
  follow: async (followerId: number, followingId: number) =>
    (
      await apiClient.post<HateoasResponse<void>>(`/api/users/${followerId}/follow`, {
        followingId,
      })
    ).data,
  unfollow: async (followerId: number, followingId: number) =>
    (
      await apiClient.delete<HateoasResponse<void>>(`/api/users/${followerId}/follow`, {
        data: { followingId },
      })
    ).data,
  getFriends: async (userId: number, page = 1, limit = 20) =>
    (
      await apiClient.get<HateoasResponse<UserType[]>>(
        `/api/users/${userId}/friends?page=${page}&limit=${limit}`,
      )
    ).data,

  getPlaylistTracksCount: async (playlistId: number) =>
    (
      await apiClient.get<HateoasResponse<PlaylistTrackItem[]>>(
        `/api/users/${playlistId}/tracks?limit=1`,
      )
    ).data.meta?.total,
  getPlaylistsByUser: async (userId: number) =>
    await apiClient.get<HateoasResponse<PlaylistDTO>>(`/api/users/${userId}/playlists`),
};
