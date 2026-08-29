"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type RoomMessage =
  | { type: "participant:joined"; payload: unknown }
  | { type: "participant:left"; payload: { userId: number } }
  | { type: "chat:message"; payload: unknown }
  | { type: "queue:updated"; payload: unknown }
  | { type: "queue:track_removed"; payload: { queueId: number; reason: string } }
  | { type: "room:closed"; payload: { roomId: number } }
  | { type: "playback:sync"; payload: unknown }
  | { type: "error"; payload: { message: string } };

const WS_BASE_URL = process.env.NEXT_PUBLIC_WS_URL;

export const useRoomSocket = (roomId: number | null, accessToken: string | null) => {
  const socketRef = useRef<WebSocket | null>(null);
  const [connected, setConnected] = useState(false);
  const [messages, setMessages] = useState<RoomMessage[]>([]);

  useEffect(() => {
    if (!accessToken || roomId === null || !WS_BASE_URL) return;

    const socket = new WebSocket(
      `${WS_BASE_URL}/rooms/${roomId}/ws?token=${encodeURIComponent(accessToken)}`,
    );
    socketRef.current = socket;

    socket.onopen = () => setConnected(true);
    socket.onclose = () => setConnected(false);
    socket.onerror = () => setConnected(false);

    socket.onmessage = (event) => {
      const data: RoomMessage = JSON.parse(event.data);
      setMessages((prev) => [...prev, data]);
    };

    return () => {
      socket.close();
      socketRef.current = null;
    };
  }, [roomId, accessToken]);

  const send = useCallback((type: string, payload: unknown) => {
    if (socketRef.current?.readyState !== WebSocket.OPEN) return;
    socketRef.current.send(JSON.stringify({ type, payload }));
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
  const requestSync = useCallback(() => send("playback:sync_request", {}), [send]);

  return { connected, messages, send, sendChatMessage, addToQueue, voteOnTrack, requestSync };
};
