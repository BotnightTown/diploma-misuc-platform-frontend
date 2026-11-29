export interface RoomType {
  id: number;
  host_id: number;
  title: string;
  description: string;
  is_active: boolean;
  max_participants: number;
  cover_url: string | null;
  cover_preset: string | null;
  is_public: boolean;
  genres: string[];
  queue_permission: "everyone" | "friends" | "moderators" | "host";
  skip_mode: "vote" | "host" | "auto";
  vote_threshold: number;
  allow_chat: boolean;
  created_at: string;
  closed_at: string | null;
}

export type CreateRoomType = Omit<
  RoomType,
  "id" | "host_id" | "is_active" | "created_at" | "closed_at"
>;

export interface RoomMessageUserType {
  id: number;
  username: string;
  avatar_url: string;
}

export interface RoomMessageType {
  id: number;
  room_id: number;
  user_id: number;
  body: string;
  created_at: string;
  users: RoomMessageUserType;
}

export interface RoomParticipantType {
  room_id: number;
  user_id: number;
  role: "host" | "co_host" | "listener";
  joined_at: string;
  left_at: string | null;
  users: RoomMessageUserType;
}

export interface RoomStateDTO {
  room: RoomType;
  participants: RoomParticipantType[];
  queue: RoomQueueType[];
  messages: RoomMessageType[];
  playback: {
    queueId: number | null;
    trackId: number | null;
    startedAt: number | null;
    isPaused: boolean;
    pausedPosition: number;
    track: TrackType | null;
  } | null;
}

export interface RoomQueueType {
  id: number;
  room_id: number;
  track_id: number;
  added_by: number;
  position: number;
  played_at: string | null;
  skipped_at: string | null;
  tracks: TrackType;
  room_votes: { user_id: number; vote: "skip" | "keep" }[];
}

export interface TrackType {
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
  artists: {
    id: number;
    name: string;
    bio: string;
    avatar_url: string;
    country: string;
    created_at: string;
  };
  albums: {
    id: number;
    artist_id: number;
    title: string;
    cover_url: string;
    release_year: number;
    type: string;
    created_at: string;
  };
  _count: {
    track_likes: number;
  };
}
