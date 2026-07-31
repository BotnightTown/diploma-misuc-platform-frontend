export interface ArtistParamsType {
  artistId: number;
}

export interface ArtistsQueryType {
  page?: number;
  limit?: number;
}

export interface CreateArtistFormType {
  name: string;
  bio?: string;
  avatar_url?: string;
  country?: string;
}

export type CreateArtistType = CreateArtistFormType;

export type UpdateArtistType = Partial<CreateArtistFormType>;

export interface ArtistUploadData {
  file: Buffer;
  filename: string;
  contentType: string;
  size: number;
  meta: CreateArtistFormType;
}

export interface ArtistUpdateUploadData {
  file: Buffer;
  filename: string;
  contentType: string;
  size: number;
  meta: UpdateArtistType;
}

export interface ArtistDTO extends CreateArtistType {
  id: number;
}
