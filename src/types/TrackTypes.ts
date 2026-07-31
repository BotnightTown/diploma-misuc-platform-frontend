export interface TrackParamsType {
  trackId: number;
}

export interface TracksQueryType {
  page?: number;
  limit?: number;
}

export interface CreateTrackFormType {
  albumId: number;
  artistId: number;
  title: string;
  durationSeconds: number;
  genre: string;
  bpm: number;
}

export type CreateTrackType = CreateTrackFormType;

export type UpdateTrackType = Partial<CreateTrackFormType>;

export interface TrackUploadData {
  file: Buffer;
  filename: string;
  contentType: string;
  size: number;
  meta: CreateTrackFormType;
}

export interface TrackUpdateUploadData {
  file: Buffer;
  filename: string;
  contentType: string;
  size: number;
  meta: UpdateTrackType;
}

export interface TrackDTO extends CreateTrackType {
  id: number;
}
