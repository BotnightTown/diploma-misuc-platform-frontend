export type CoverPalette = [string, string];

export interface Artist {
  id: string;
  name: string;
  genre: string;
  monthlyListeners: number;
  bio: string;
  palette: CoverPalette;
  followers: number;
  isVerified: boolean;
}

export interface Track {
  id: string;
  title: string;
  artistId: string;
  albumId: string;
  durationSec: number;
  trackNumber: number;
  plays: number;
}

export interface Album {
  id: string;
  title: string;
  artistId: string;
  year: number;
  type: "альбом" | "EP" | "сингл";
  palette: CoverPalette;
  trackIds: string[];
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  ownerId: string;
  palette: CoverPalette;
  trackIds: string[];
  followers: number;
  isPublic: boolean;
}

export interface UserProfile {
  id: string;
  displayName: string;
  email: string;
  memberSince: string;
  palette: CoverPalette;
  followingArtistIds: string[];
  playlistIds: string[];
  recentlyPlayedTrackIds: string[];
  stats: {
    minutesListened: number;
    topGenre: string;
    tracksLiked: number;
  };
}
