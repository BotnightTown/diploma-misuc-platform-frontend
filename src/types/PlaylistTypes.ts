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

export interface PlaylistSummary {
  id: number;
  userId: number;
  title: string;
  description: string;
  cover_url: string;
  is_public: boolean;
  tracksCount: number;
}

export interface PlaylistTrackItem {
  id: number;
  album_id: number;
  artist_id: number;
  title: string;
  duration_seconds: number;
  genre: string;
  bpm: number;
  audio_url: string;
  play_count: number;
  created_at: string;
  position: number;
  added_at: string;
}

export interface PlaylistTracksMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
