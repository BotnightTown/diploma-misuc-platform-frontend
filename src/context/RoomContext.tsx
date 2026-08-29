"use client";

import {
  createContext,
  type Dispatch,
  type RefObject,
  type SetStateAction,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useParams } from "next/navigation";
import { useAuthContext } from "@/context/AuthContext";
import { useRoomSocket } from "@/hooks/useRoomSocket";
import { fetchRoomState, type RoomStateDTO } from "@/lib/api/rooms";
import type { ChatMessage } from "@/data/mockData";
import type { Member, QueueItem, Room, Song } from "@/types/RoomTypes";
import { getAccessToken } from "@/lib/api/client";

type QueueVote = "skip" | "keep" | 1 | -1;

type FloatingReaction = {
  id: string;
  emoji: string;
  x: number;
};

interface RoomContextType {
  accentColor: string;
  room: Room;
  loading: boolean;
  isPlaying: boolean;
  elapsed: number;
  progress: number;
  currentUserId: number;
  isHostOrCoHost: boolean;
  userVotedSkip: boolean;
  setUserVotedSkip: Dispatch<SetStateAction<boolean>>;
  voteSkipCount: number;
  setVoteSkipCount: Dispatch<SetStateAction<number>>;
  activeTab: "chat" | "queue";
  setActiveTab: Dispatch<SetStateAction<"chat" | "queue">>;
  queueItems: QueueItem[];
  voteQueue: (queueId: number, vote: QueueVote) => void;
  messages: ChatMessage[];
  chatEndRef: RefObject<HTMLDivElement | null>;
  chatInput: string;
  setChatInput: Dispatch<SetStateAction<string>>;
  sendMessage: () => void;
  reactions: string[];
  floatingReactions: FloatingReaction[];
  sendReaction: (emoji: string) => void;
  playNext: () => void;
  pausePlayback: () => void;
  resumePlayback: () => void;
}

const FALLBACK_COVER =
  "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=640&h=640&fit=crop";
const FALLBACK_AVATAR =
  "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=120&h=120&fit=crop";
const REACTIONS = ["🔥", "💜", "🎧", "⚡", "✨"];

const MOCK_SONG: Song = {
  id: "mock-song",
  title: "Waiting for backend track",
  artist: "Harmoniq",
  album: "Live Room",
  duration: 180,
  coverUrl: FALLBACK_COVER,
};

const MOCK_HOST: Member = {
  id: "0",
  name: "Host",
  avatar: FALLBACK_AVATAR,
  isHost: true,
  isModerator: false,
  isActive: true,
  joinedAt: 0,
};

const MOCK_ROOM: Room = {
  id: "0",
  name: "Live Room",
  description: "Room data is loading.",
  host: MOCK_HOST,
  currentSong: MOCK_SONG,
  progress: 0,
  queue: [],
  members: [MOCK_HOST],
  listeners: 1,
  genre: "Mixed",
  tags: ["Live"],
  isPublic: true,
  coverUrl: FALLBACK_COVER,
  accentColor: "#7c3aed",
  sessionMinutes: 0,
};

const RoomContext = createContext<RoomContextType | null>(null);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null;

const text = (value: unknown, fallback = "") => (typeof value === "string" ? value : fallback);
const num = (value: unknown, fallback = 0) => (typeof value === "number" ? value : fallback);
const bool = (value: unknown, fallback = false) => (typeof value === "boolean" ? value : fallback);
const list = (value: unknown): unknown[] => (Array.isArray(value) ? value : []);

const normalizeRole = (role: unknown) => text(role).replace("_", "-").toLowerCase();

const toMember = (value: unknown, hostId: number, index: number): Member => {
  const item = isRecord(value) ? value : {};
  const user = isRecord(item.user) ? item.user : item;
  const id = num(item.user_id, num(user.id, index + 1));
  const role = normalizeRole(item.role);

  return {
    id: String(id),
    name: text(user.username, text(user.name, `Listener ${index + 1}`)),
    avatar: text(user.avatar_url, text(user.avatar, FALLBACK_AVATAR)),
    isHost: id === hostId || role === "host",
    isModerator: role === "co-host" || role === "co_host" || role === "moderator",
    isActive: bool(item.is_active, true),
    joinedAt: num(item.joined_at, index),
  };
};

const toSong = (value: unknown): Song => {
  const item = isRecord(value) ? value : {};

  return {
    id: String(num(item.id, 0) || text(item.id, MOCK_SONG.id)),
    title: text(item.title, MOCK_SONG.title),
    artist: text(item.artist, text(item.artist_name, "Unknown artist")),
    album: text(item.album, text(item.album_title, "Single")),
    duration: num(item.duration, num(item.duration_seconds, MOCK_SONG.duration)),
    coverUrl: text(item.coverUrl, text(item.cover_url, text(item.image_url, FALLBACK_COVER))),
    audioUrl: text(item.audioUrl, text(item.audio_url, "")) || undefined,
  };
};

const toQueueItem = (value: unknown, index: number, currentUserId: number): QueueItem => {
  const item = isRecord(value) ? value : {};
  const songSource = item.song ?? item.track ?? item;
  const votes = list(item.room_votes);
  const addedBy = isRecord(item.added_by) ? item.added_by : item.addedBy;

  return {
    id: num(item.id, index + 1),
    song: toSong(songSource),
    addedBy: text(addedBy, text(item.addedBy, "Someone")),
    votes: num(item.votes, votes.length),
    userVoted: votes.some((vote) => {
      if (!isRecord(vote)) return false;
      return num(vote.user_id) === currentUserId && text(vote.vote) === "keep";
    }),
  };
};

const toChatMessage = (value: unknown, index: number): ChatMessage => {
  const item = isRecord(value) ? value : {};
  const user = isRecord(item.user) ? item.user : item;

  return {
    id: String(num(item.id, index + 1) || text(item.id, `message-${index + 1}`)),
    userId: String(num(item.user_id, num(user.id, 0))),
    username: text(user.username, text(item.username, "Listener")),
    text: text(item.text, text(item.body, text(item.content, ""))),
    timestamp: text(item.timestamp, text(item.created_at, "now")),
  };
};

const toRoom = (snapshot: RoomStateDTO | null, currentUserId: number): Room => {
  if (!snapshot) return MOCK_ROOM;

  const hostId = snapshot.room.host_id;
  const members = list(snapshot.participants).map((participant, index) =>
    toMember(participant, hostId, index),
  );
  const host = members.find((member) => member.isHost) ?? { ...MOCK_HOST, id: String(hostId) };
  const currentSong = snapshot.playback?.track ? toSong(snapshot.playback.track) : MOCK_SONG;
  const queue = list(snapshot.queue).map((item, index) => toQueueItem(item, index, currentUserId));

  return {
    id: String(snapshot.room.id),
    name: snapshot.room.title || MOCK_ROOM.name,
    description: snapshot.room.description || MOCK_ROOM.description,
    host,
    currentSong,
    progress: 0,
    queue,
    members: members.length > 0 ? members : [host],
    listeners: members.length || 1,
    genre: "Mixed",
    tags: ["Live"],
    isPublic: true,
    coverUrl: currentSong.coverUrl,
    accentColor: MOCK_ROOM.accentColor,
    sessionMinutes: Math.max(0, Math.floor(num(snapshot.playback?.startedAt) / 60000)),
  };
};

export const RoomProvider = ({
  roomId: roomIdProp,
  children,
}: {
  roomId?: number;
  children: React.ReactNode;
}) => {
  const params = useParams<{ roomId?: string }>();
  const parsedRoomId = Number(params?.roomId);
  const roomId = roomIdProp ?? (Number.isFinite(parsedRoomId) ? parsedRoomId : null);
  const { user } = useAuthContext();
  const currentUserId = user?.id ?? 0;
  const accessToken = getAccessToken();

  const [snapshot, setSnapshot] = useState<RoomStateDTO | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"chat" | "queue">("chat");
  const [chatInput, setChatInput] = useState("");
  const [userVotedSkip, setUserVotedSkip] = useState(false);
  const [voteSkipCount, setVoteSkipCount] = useState(0);
  const [floatingReactions, setFloatingReactions] = useState<FloatingReaction[]>([]);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const { connected, messages: wsMessages, send } = useRoomSocket(roomId, accessToken);

  useEffect(() => {
    if (!accessToken || roomId === null) {
      queueMicrotask(() => {
        setSnapshot(null);
        setLoading(false);
      });
      return;
    }

    let cancelled = false;
    queueMicrotask(() => setLoading(true));

    fetchRoomState(accessToken, roomId)
      .then((data) => {
        if (!cancelled) setSnapshot(data);
      })
      .catch(() => {
        if (!cancelled) setSnapshot(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [roomId, accessToken]);

  const wasConnected = useRef(connected);
  useEffect(() => {
    if (connected && !wasConnected.current && accessToken && roomId !== null) {
      fetchRoomState(accessToken, roomId)
        .then(setSnapshot)
        .catch(() => setSnapshot(null));
    }
    wasConnected.current = connected;
  }, [connected, roomId, accessToken]);

  useEffect(() => {
    if (wsMessages.length === 0) return;

    const last = wsMessages[wsMessages.length - 1];

    if (last.type === "queue:updated" && accessToken && roomId !== null) {
      fetchRoomState(accessToken, roomId)
        .then(setSnapshot)
        .catch(() => setSnapshot(null));
      return;
    }

    queueMicrotask(() => {
      setSnapshot((prev) => {
        if (!prev) return prev;

        switch (last.type) {
          case "chat:message":
            return { ...prev, messages: [...prev.messages, last.payload] };
          case "participant:joined":
            return { ...prev, participants: [...prev.participants, last.payload] };
          case "participant:left":
            return {
              ...prev,
              participants: prev.participants.filter((participant) => {
                if (!isRecord(participant)) return true;
                return num(participant.user_id, num(participant.id)) !== last.payload.userId;
              }),
            };
          case "queue:track_removed":
            return {
              ...prev,
              queue: prev.queue.filter((queueItem) => {
                if (!isRecord(queueItem)) return true;
                return num(queueItem.id) !== last.payload.queueId;
              }),
            };
          case "playback:sync":
            return { ...prev, playback: last.payload as RoomStateDTO["playback"] };
          case "room:closed":
            return { ...prev, room: { ...prev.room, is_active: false } };
          default:
            return prev;
        }
      });
    });
  }, [wsMessages, accessToken, roomId]);

  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const playback = snapshot?.playback;

    if (!playback || playback.isPaused || !playback.startedAt) {
      queueMicrotask(() => setElapsed(playback?.pausedPosition ?? 0));
      return;
    }

    const tick = () => setElapsed(Math.max(0, (Date.now() - playback.startedAt!) / 1000));
    tick();
    const interval = window.setInterval(tick, 250);

    return () => window.clearInterval(interval);
  }, [snapshot?.playback]);

  const room = useMemo(() => toRoom(snapshot, currentUserId), [snapshot, currentUserId]);
  const queueItems = room.queue;
  const isPlaying = !!snapshot?.playback?.trackId && !snapshot.playback.isPaused;
  const progress = snapshot?.playback?.track
    ? Math.min(1, elapsed / snapshot.playback.track.duration_seconds)
    : 0;
  const isHostOrCoHost = room.members.some(
    (member: any) => member.id === String(currentUserId) && (member.isHost || member.isModerator),
  );
  const messages = useMemo(
    () => list(snapshot?.messages).map((message, index) => toChatMessage(message, index)),
    [snapshot?.messages],
  );

  const voteQueue = (queueId: number, vote: QueueVote) => {
    const normalizedVote = vote === 1 ? "keep" : vote === -1 ? "skip" : vote;
    send("queue:vote", { queue_id: queueId, vote: normalizedVote });
  };

  const sendMessage = () => {
    const body = chatInput.trim();
    if (!body) return;

    send("chat:send", { body });
    setChatInput("");
  };

  const sendReaction = (emoji: string) => {
    const reaction = {
      id: `${emoji}-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      emoji,
      x: Math.floor(Math.random() * 80) + 10,
    };

    setFloatingReactions((prev) => [...prev, reaction]);
    send("reaction:send", { emoji });
    window.setTimeout(() => {
      setFloatingReactions((prev) => prev.filter((item) => item.id !== reaction.id));
    }, 1800);
  };

  const value: RoomContextType = {
    accentColor: room.accentColor,
    room: { ...room, progress },
    loading,
    isPlaying,
    elapsed,
    progress,
    currentUserId,
    isHostOrCoHost,
    userVotedSkip,
    setUserVotedSkip,
    voteSkipCount,
    setVoteSkipCount,
    activeTab,
    setActiveTab,
    queueItems,
    voteQueue,
    messages,
    chatEndRef,
    chatInput,
    setChatInput,
    sendMessage,
    reactions: REACTIONS,
    floatingReactions,
    sendReaction,
    playNext: () => send("playback:play_next", {}),
    pausePlayback: () => send("playback:pause", {}),
    resumePlayback: () => send("playback:resume", {}),
  };

  return <RoomContext.Provider value={value}>{children}</RoomContext.Provider>;
};

export const useRoomContext = () => {
  const context = useContext(RoomContext);
  if (!context) {
    throw new Error("useRoomContext must be used within a RoomProvider");
  }
  return context;
};
