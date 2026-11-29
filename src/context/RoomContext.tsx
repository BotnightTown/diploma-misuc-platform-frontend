"use client";

import {
  createContext,
  type Dispatch,
  type RefObject,
  type SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import type { CreateRoomType, RoomStateDTO } from "@/types/RoomTypes";
import { fetchRoom, joinRoom, leaveRoom, updateRoom } from "@/lib/api/rooms";
import { useAuthContext } from "@/context/AuthContext";
import { useParams } from "next/navigation";
import { getAccessToken } from "@/lib/api/client";
import { useRoomSocket, type RoomSocketEvent } from "@/hooks/useRoomSocket";
import { ActiveRoomQueueContext } from "@/hooks/useActiveRoomQueue";

interface RoomContextType {
  room: RoomStateDTO | null;
  loading: boolean;
  formatSessionDuration: (createdAt: string) => string;
  accentColor: string;
  isPlaying: boolean;
  elapsed: number;
  progress: number;
  volume: number;
  setVolume: Dispatch<SetStateAction<number>>;
  isHost: boolean;
  isModerator: boolean;
  canSkipCurrentTrack: boolean;
  skipCurrentTrack: () => boolean;
  socketConnected: boolean;
  socketError: string | null;
  roomError: string | null;
  sendChatMessage: (body: string) => boolean;
  addTrackToQueue: (trackId: number) => boolean;
  voteTrack: (queueId: number, vote: "skip" | "keep") => boolean;
  playNext: () => boolean;
  pausePlayback: () => boolean;
  resumePlayback: () => boolean;
  seekPlayback: (positionSeconds: number) => boolean;
  leaveActiveRoom: () => Promise<void>;
  updateRoomSettings: (data: Partial<CreateRoomType>) => Promise<void>;
  activeTab: "chat" | "queue";
  setActiveTab: Dispatch<SetStateAction<"chat" | "queue">>;
  chatEndRef: RefObject<HTMLDivElement | null>;
  chatInput: string;
  setChatInput: Dispatch<SetStateAction<string>>;
}

const RoomContext = createContext<RoomContextType | null>(null);

export const RoomProvider = ({ children }: { children: React.ReactNode }) => {
  const params = useParams<{ roomId?: string }>();
  const roomIdParam = params.roomId;
  const parsedRouteRoomId = roomIdParam ? Number(roomIdParam) : null;
  const routeRoomId =
    parsedRouteRoomId !== null && Number.isInteger(parsedRouteRoomId) && parsedRouteRoomId > 0
      ? parsedRouteRoomId
      : null;
  const { user, isLoading: authLoading } = useAuthContext();
  const [activeRoomId, setActiveRoomId] = useState<number | null>(null);
  const roomId = roomIdParam ? (routeRoomId ?? NaN) : (activeRoomId ?? NaN);
  const isValidRoomId = Number.isInteger(roomId) && roomId > 0;
  const [snapshot, setSnapshot] = useState<RoomStateDTO | null>(null);
  const [snapshotRoomId, setSnapshotRoomId] = useState<number | null>(null);
  const currentSnapshot = isValidRoomId && snapshotRoomId === roomId ? snapshot : null;
  const [joinedRoomId, setJoinedRoomId] = useState<number | null>(null);
  const [roomError, setRoomError] = useState<string | null>(null);
  const [socketError, setSocketError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"chat" | "queue">("chat");
  const [chatInput, setChatInput] = useState("");
  const [volume, setVolume] = useState(0.75);
  const chatEndRef = useRef<HTMLDivElement | null>(null);
  const accentColor = "A2C7F5";

  // Ref для збереження поточного roomId, щоб не перевизначати handleRoomEvent
  const roomIdRef = useRef(roomId);
  useEffect(() => {
    roomIdRef.current = roomId;
  }, [roomId]);

  useEffect(() => {
    if (routeRoomId !== null) {
      sessionStorage.setItem("harmoniq_active_room_id", String(routeRoomId));
      setActiveRoomId(routeRoomId);
      return;
    }

    if (!roomIdParam) {
      const savedRoomId = Number(sessionStorage.getItem("harmoniq_active_room_id"));
      if (Number.isInteger(savedRoomId) && savedRoomId > 0) {
        setActiveRoomId(savedRoomId);
      }
    }
  }, [routeRoomId, roomIdParam]);

  useEffect(() => {
    if (authLoading || user) return;
    sessionStorage.removeItem("harmoniq_active_room_id");
    setActiveRoomId(null);
  }, [authLoading, user]);

  const socketRoomId = joinedRoomId === roomId && isValidRoomId ? roomId : null;

  // Стабільний handleRoomEvent без зайвих залежностей
  const handleRoomEvent = useCallback((event: RoomSocketEvent) => {
    const currentRoomId = roomIdRef.current;
    if (!Number.isInteger(currentRoomId) || currentRoomId <= 0) return;

    if (event.type === "error") {
      setSocketError(event.payload.message);
      return;
    }

    setSocketError(null);

    if (event.type === "chat:message") {
      setSnapshot((previous) => {
        if (!previous) return previous;
        if (previous.messages.some((item) => item.id === event.payload.id)) return previous;
        return { ...previous, messages: [...previous.messages, event.payload] };
      });
      return;
    }

    if (event.type === "playback:sync") {
      setSnapshot((previous) =>
        previous ? { ...previous, playback: event.payload } : previous
      );
      return;
    }

    if (event.type === "room:closed") {
      setSnapshot((previous) =>
        previous
          ? {
              ...previous,
              room: { ...previous.room, is_active: false },
              playback: null,
            }
          : previous
      );
      return;
    }

    fetchRoom("", currentRoomId)
      .then((data) => {
        setSnapshot(data);
        setSnapshotRoomId(currentRoomId);
      })
      .catch((error: unknown) => {
        setRoomError(error instanceof Error ? error.message : "Could not refresh this room.");
      });
  }, []); // Порожній масив залежностей гарантує збереження WebSocket-з'єднання!

  const {
    connected: socketConnected,
    sendChatMessage,
    addToQueue,
    voteOnTrack,
    playNext,
    pausePlayback,
    resumePlayback,
    seekPlayback,
  } = useRoomSocket(socketRoomId, getAccessToken(), handleRoomEvent);

  useEffect(() => {
    if (!isValidRoomId || !user) return;

    let cancelled = false;
    joinRoom("", roomId)
      .then(() => {
        if (cancelled) return null;
        setJoinedRoomId(roomId);
        return fetchRoom("", roomId);
      })
      .then((data) => {
        if (data && !cancelled) {
          setSnapshot(data);
          setSnapshotRoomId(roomId);
          setRoomError(null);
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setSnapshot(null);
          setSnapshotRoomId(roomId);
          setRoomError(error instanceof Error ? error.message : "Could not load this room.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [roomId, isValidRoomId, user]);

  const playback = currentSnapshot?.playback;
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!playback || playback.isPaused || !playback.startedAt) {
      setElapsed(playback?.pausedPosition ?? 0);
      return;
    }

    const tick = () => setElapsed(Math.max(0, (Date.now() - playback.startedAt!) / 1000));
    tick();
    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [playback?.isPaused, playback?.startedAt, playback?.pausedPosition]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentSnapshot?.messages?.length]);

  const currentParticipant = currentSnapshot?.participants.find(
    (participant) => participant.user_id === user?.id
  );
  const isHost = currentParticipant?.role === "host";
  const isModerator = currentParticipant?.role === "co_host";
  const isPlaying = !!playback?.trackId && !playback.isPaused;
  const canSkipCurrentTrack =
    !!playback?.queueId &&
    currentSnapshot?.room.skip_mode !== "auto" &&
    (isHost || currentSnapshot?.room.skip_mode === "vote");

  const skipCurrentTrack = () => {
    if (!playback?.queueId || !currentSnapshot) return false;
    if (isHost) return playNext();
    if (currentSnapshot.room.skip_mode === "vote") {
      return voteOnTrack(playback.queueId, "skip");
    }
    return false;
  };

  const progress = playback?.track ? Math.min(1, elapsed / playback.track.duration_seconds) : 0;

  const formatSessionDuration = (createdAt: string) => {
    const elapsedMinutes = Math.floor(
      Math.max(0, Date.now() - new Date(createdAt).getTime()) / 60_000
    );
    const hours = Math.floor(elapsedMinutes / 60);
    const minutes = elapsedMinutes % 60;
    return hours === 0 ? `${minutes}m` : `${hours}h ${minutes}m`;
  };

  const leaveActiveRoom = async () => {
    if (!isValidRoomId) return;
    await leaveRoom("", roomId);
    setJoinedRoomId(null);
    setSnapshot(null);
    setSnapshotRoomId(null);
    setActiveRoomId(null);
    sessionStorage.removeItem("harmoniq_active_room_id");
  };

  const updateRoomSettings = async (data: Partial<CreateRoomType>) => {
    if (!isValidRoomId) return;
    await updateRoom("", roomId, data);
    const refreshedRoom = await fetchRoom("", roomId);
    setSnapshot(refreshedRoom);
    setSnapshotRoomId(roomId);
  };

  const value: RoomContextType = {
    room: currentSnapshot,
    loading: isValidRoomId && (snapshotRoomId !== roomId || joinedRoomId !== roomId),
    formatSessionDuration,
    accentColor,
    isPlaying,
    elapsed,
    progress,
    volume,
    setVolume,
    isHost,
    isModerator,
    canSkipCurrentTrack,
    skipCurrentTrack,
    socketConnected,
    socketError,
    roomError,
    sendChatMessage,
    addTrackToQueue: addToQueue,
    voteTrack: voteOnTrack,
    playNext,
    pausePlayback,
    resumePlayback,
    seekPlayback,
    leaveActiveRoom,
    updateRoomSettings,
    activeTab,
    setActiveTab,
    chatEndRef,
    chatInput,
    setChatInput,
  };

  return (
    <RoomContext.Provider value={value}>
      <ActiveRoomQueueContext.Provider
        value={{
          activeRoomId: socketRoomId,
          activeRoomTitle: currentSnapshot?.room.title ?? null,
          addToQueue,
        }}
      >
        {children}
      </ActiveRoomQueueContext.Provider>
    </RoomContext.Provider>
  );
};

export const useRoomContext = () => {
  const context = useContext(RoomContext);
  if (!context) {
    throw new Error("useRoomContext must be used within a RoomProvider");
  }
  return context;
};