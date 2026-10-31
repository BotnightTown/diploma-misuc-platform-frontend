"use client";

import {
  createContext,
  type Dispatch,
  type RefObject,
  type SetStateAction,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import type { RoomStateDTO } from "@/types/RoomTypes";
import { fetchRoom } from "@/lib/api/rooms";
import { useAuthContext } from "@/context/AuthContext";
import { useParams } from "next/navigation";

interface RoomContextType {
  // accentColor: string;
  room: RoomStateDTO | null;
  loading: boolean;
  formatSessionDuration: (createdAt: string) => string;
  accentColor: string;
  isPlaying: boolean;
  elapsed: number;
  progress: number;
  isHost: boolean;
  isModerator: boolean;
  // currentUserId: number;
  // isHostOrCoHost: boolean;
  // userVotedSkip: boolean;
  // setUserVotedSkip: Dispatch<SetStateAction<boolean>>;
  // voteSkipCount: number;
  // setVoteSkipCount: Dispatch<SetStateAction<number>>;
  activeTab: "chat" | "queue";
  setActiveTab: Dispatch<SetStateAction<"chat" | "queue">>;
  // queueItems: QueueItem[];
  // voteQueue: (queueId: number, vote: QueueVote) => void;
  // messages: ChatMessage[];
  chatEndRef: RefObject<HTMLDivElement | null>;
  chatInput: string;
  setChatInput: Dispatch<SetStateAction<string>>;
  // floatingReactions: FloatingReaction[];
  // sendReaction: (emoji: string) => void;
  // playNext: () => void;
  // pausePlayback: () => void;
  // resumePlayback: () => void;
}

const RoomContext = createContext<RoomContextType | null>(null);

export const RoomProvider = ({
  // roomId: roomIdProp,
  children,
}: {
  // roomId?: number;
  children: React.ReactNode;
}) => {
  const params = useParams<{ roomId?: string }>();
  const roomIdParam = params.roomId;
  const roomId = roomIdParam ? Number(roomIdParam) : NaN;
  const isValidRoomId = Number.isInteger(roomId) && roomId > 0;
  const { user } = useAuthContext();
  const accentColor = "A2C7F5";
  const [snapshot, setSnapshot] = useState<RoomStateDTO | null>(null);
  const [snapshotRoomId, setSnapshotRoomId] = useState<number | null>(null);
  const currentSnapshot = isValidRoomId && snapshotRoomId === roomId ? snapshot : null;
  // const listenerCount =
  const [activeTab, setActiveTab] = useState<"chat" | "queue">("chat");
  const [chatInput, setChatInput] = useState("");
  // const [userVotedSkip, setUserVotedSkip] = useState(false);
  // const [voteSkipCount, setVoteSkipCount] = useState(0);
  // const [floatingReactions, setFloatingReactions] = useState<FloatingReaction[]>([]);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // const { connected, messages: wsMessages, send } = useRoomSocket(roomId, accessToken);

  useEffect(() => {
    if (!isValidRoomId) return;

    let cancelled = false;

    fetchRoom("", roomId)
      .then((data) => {
        if (!cancelled) {
          setSnapshot(data);
          setSnapshotRoomId(roomId);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSnapshot(null);
          setSnapshotRoomId(roomId);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [roomId, isValidRoomId]);

  const getSessionMinutes = (createdAt: string): number => {
    console.log("CREATED AT FIRST" + createdAt);
    const created = new Date(createdAt).getTime();
    const now = Date.now();
    const diffMs = Math.max(0, now - created);
    return Math.floor(diffMs / (1000 * 60));
  };

  const formatSessionDuration = (createdAt: string): string => {
    console.log("CREATED AT SECOND" + createdAt);
    const totalMinutes = getSessionMinutes(createdAt);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    if (hours === 0) return `${minutes}m`;
    return `${hours}h ${minutes}m`;
  };

  const currentParticipant = currentSnapshot?.participants.find(
    (participant) => participant.user_id === user?.id,
  );
  const isHost = currentParticipant?.role === "host";

  const isModerator = currentParticipant?.role === "co_host";
  // const wasConnected = useRef(connected);
  // useEffect(() => {
  //   if (connected && !wasConnected.current && accessToken && roomId !== null) {
  //     fetchRoomState(accessToken, roomId)
  //       .then(setSnapshot)
  //       .catch(() => setSnapshot(null));
  //   }
  //   wasConnected.current = connected;
  // }, [connected, roomId, accessToken]);

  // useEffect(() => {
  //   if (wsMessages.length === 0) return;

  //   const last = wsMessages[wsMessages.length - 1];

  //   if (last.type === "queue:updated" && accessToken && roomId !== null) {
  //     fetchRoomState(accessToken, roomId)
  //       .then(setSnapshot)
  //       .catch(() => setSnapshot(null));
  //     return;
  //   }

  //   queueMicrotask(() => {
  //     setSnapshot((prev) => {
  //       if (!prev) return prev;

  //       switch (last.type) {
  //         case "chat:message":
  //           return { ...prev, messages: [...prev.messages, last.payload] };
  //         case "participant:joined":
  //           return { ...prev, participants: [...prev.participants, last.payload] };
  //         case "participant:left":
  //           return {
  //             ...prev,
  //             participants: prev.participants.filter((participant) => {
  //               if (!isRecord(participant)) return true;
  //               return num(participant.user_id, num(participant.id)) !== last.payload.userId;
  //             }),
  //           };
  //         case "queue:track_removed":
  //           return {
  //             ...prev,
  //             queue: prev.queue.filter((queueItem) => {
  //               if (!isRecord(queueItem)) return true;
  //               return num(queueItem.id) !== last.payload.queueId;
  //             }),
  //           };
  //         case "playback:sync":
  //           return { ...prev, playback: last.payload as RoomStateDTO["playback"] };
  //         case "room:closed":
  //           return { ...prev, room: { ...prev.room, is_active: false } };
  //         default:
  //           return prev;
  //       }
  //     });
  //   });
  // }, [wsMessages, accessToken, roomId]);

  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const playback = currentSnapshot?.playback;

    if (!playback || playback.isPaused || !playback.startedAt) {
      queueMicrotask(() => setElapsed(playback?.pausedPosition ?? 0));
      return;
    }

    const tick = () => setElapsed(Math.max(0, (Date.now() - playback.startedAt!) / 1000));
    tick();
    const interval = window.setInterval(tick, 250);

    return () => window.clearInterval(interval);
  }, [currentSnapshot?.playback]);

  // const queueItems = room.queue;
  const isPlaying = !!currentSnapshot?.playback?.trackId && !currentSnapshot.playback.isPaused;
  const progress = currentSnapshot?.playback?.track
    ? Math.min(1, elapsed / currentSnapshot.playback.track.duration_seconds)
    : 0;
  // const isHostOrCoHost = room.members.some(
  //   (member: any) => member.id === String(currentUserId) && (member.isHost || member.isModerator),
  // );
  // const messages = useMemo(
  //   () => list(snapshot?.messages).map((message, index) => toChatMessage(message, index)),
  //   [snapshot?.messages],
  // );

  // const voteQueue = (queueId: number, vote: QueueVote) => {
  //   const normalizedVote = vote === 1 ? "keep" : vote === -1 ? "skip" : vote;
  //   send("queue:vote", { queue_id: queueId, vote: normalizedVote });
  // };

  const value: RoomContextType = {
    // accentColor: room.accentColor,
    room: currentSnapshot,
    loading: isValidRoomId && snapshotRoomId !== roomId,
    formatSessionDuration,
    accentColor,
    isPlaying,
    elapsed,
    progress,
    isHost,
    isModerator,
    // currentUserId,
    // isHostOrCoHost,
    // userVotedSkip,
    // setUserVotedSkip,
    // voteSkipCount,
    // setVoteSkipCount,
    activeTab,
    setActiveTab,
    // queueItems,
    // voteQueue,
    // messages,
    chatEndRef,
    chatInput,
    setChatInput,
    // floatingReactions,
    // sendReaction,
    // playNext: () => send("playback:play_next", {}),
    // pausePlayback: () => send("playback:pause", {}),
    // resumePlayback: () => send("playback:resume", {}),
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
