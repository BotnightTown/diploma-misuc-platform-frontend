export interface PlaylistsParamsType {
  artistId: number;
}

export interface PlaylistTrackParamsType {
  playlistId: number;
  trackId: number;
}

export interface PlaylistsQueryType {
  page?: number;
  limit?: number;
}

export interface CreatePlaylistFormType {
  title: string;
  description?: string;
  coverUrl?: string;
  is_public?: boolean;
}

export type CreatePlaylistType = CreatePlaylistFormType;

export type UpdatePlaylistType = Partial<CreatePlaylistFormType>;

export interface PlaylistDTO extends CreatePlaylistType {
  id: number;
  user_id?: number;
}
