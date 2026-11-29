"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RoomMessageType, RoomParticipantType, RoomStateDTO } from "@/types/RoomTypes";

export type RoomSocketEvent =
  | { type: "participant:joined"; payload: RoomParticipantType }
  | { type: "participant:left"; payload: { userId: number } }
  | { type: "chat:message"; payload: RoomMessageType }
  | { type: "queue:updated"; payload: unknown }
  | { type: "queue:track_removed"; payload: { queueId: number; reason: string } }
  | { type: "room:closed"; payload: { roomId: number } }
  | { type: "playback:sync"; payload: RoomStateDTO["playback"] }
  | { type: "error"; payload: { message: string } };

function getRoomSocketUrl(roomId: number): string | null {
  const baseUrl = process.env.NEXT_PUBLIC_WS_URL ?? process.env.NEXT_PUBLIC_API_URL;
  if (!baseUrl) return null;

  const url = new URL(baseUrl);
  url.protocol = url.protocol === "https:" || url.protocol === "wss:" ? "wss:" : "ws:";
  const path = url.pathname.replace(/\/+$/, "");
  const apiPath = path.endsWith("/api") ? path : `${path}/api`;
  url.pathname = `${apiPath}/rooms/${roomId}/ws`;
  return url.toString();
}

export const useRoomSocket = (
  roomId: number | null,
  accessToken: string | null,
  onEvent: (event: RoomSocketEvent) => void,
) => {
  const socketRef = useRef<WebSocket | null>(null);
  const [connection, setConnection] = useState({ roomId: null as number | null, connected: false });
  const connected = connection.roomId === roomId && connection.connected;
  const onEventRef = useRef(onEvent);

  useEffect(() => {
    onEventRef.current = onEvent;
  }, [onEvent]);

  useEffect(() => {
    if (!accessToken || roomId === null) return;
    const url = getRoomSocketUrl(roomId);
    if (!url) {
      console.error(
        "Room WebSocket is unavailable: set NEXT_PUBLIC_API_URL or NEXT_PUBLIC_WS_URL.",
      );
      return;
    }

    const socket = new WebSocket(`${url}?token=${encodeURIComponent(accessToken)}`);
    socketRef.current = socket;

    socket.onopen = () => {
      if (socketRef.current !== socket) return;
      setConnection({ roomId, connected: true });
      socket.send(JSON.stringify({ type: "playback:sync_request", payload: {} }));
    };
    socket.onclose = () => {
      if (socketRef.current === socket) {
        socketRef.current = null;
        setConnection({ roomId, connected: false });
      }
    };
    socket.onerror = () => {
      if (socketRef.current === socket) setConnection({ roomId, connected: false });
    };
    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data) as RoomSocketEvent;
        onEventRef.current(data);
      } catch (error) {
        console.error("Failed to parse room WebSocket message:", error);
      }
    };

    return () => {
      socketRef.current = null;
      socket.close();
    };
  }, [roomId, accessToken]);

  const send = useCallback((type: string, payload: unknown): boolean => {
    const socket = socketRef.current;
    if (!socket || socket.readyState !== WebSocket.OPEN) return false;
    socket.send(JSON.stringify({ type, payload }));
    return true;
  }, []);

  const sendChatMessage = useCallback((body: string) => send("chat:send", { body }), [send]);
  const addToQueue = useCallback(
    (trackId: number) => send("queue:add", { track_id: trackId }),
    [send],
  );
  const voteOnTrack = useCallback(
    (queueId: number, vote: "skip" | "keep") => send("queue:vote", { queue_id: queueId, vote }),
    [send],
  );
  const playNext = useCallback(() => send("playback:play_next", {}), [send]);
  const pausePlayback = useCallback(() => send("playback:pause", {}), [send]);
  const resumePlayback = useCallback(() => send("playback:resume", {}), [send]);
  const seekPlayback = useCallback(
    (positionSeconds: number) => send("playback:seek", { position_seconds: positionSeconds }),
    [send],
  );

  return {
    connected,
    send,
    sendChatMessage,
    addToQueue,
    voteOnTrack,
    playNext,
    pausePlayback,
    resumePlayback,
    seekPlayback,
  };
};
