export interface Track {
  id: number;
  title: string;
  artist: string;
  duration_seconds: number;
  cover_url: string | null;
  audio_url: string;
  genre: string;
  bpm: number;
}

export interface Album {
  id: number;
  title: string;
  artist: string;
  cover_url: string | null;
  release_year: number;
  type: string;
}

export interface PlaylistSummary {
  id: number;
  userId: number;
  title: string;
  description: string;
  cover_url: string | null;
  is_public: boolean;
  trackCount: number;
}
