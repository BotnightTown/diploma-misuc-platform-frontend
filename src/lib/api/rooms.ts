import { CreateRoomType } from "@/types/RoomTypes";
import { apiClient } from "./client";

export interface RoomStateDTO {
  room: {
    id: number;
    title: string;
    description: string;
    host_id: number;
    is_active: boolean;
    max_participants: number;
  };
  participants: unknown[];
  queue: unknown[];
  messages: unknown[];
  playback: {
    queueId: number | null;
    trackId: number | null;
    startedAt: number | null;
    isPaused: boolean;
    pausedPosition: number;
    track: { id: number; title: string; audio_url: string; duration_seconds: number } | null;
  } | null;
}

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetchRoomState(accessToken: string, roomId: number): Promise<RoomStateDTO> {
  const res = await fetch(`${BASE_URL}/rooms/${roomId}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error((await res.json()).detail);
  const json = await res.json();
  return json.data; // ваш HATEOAS response wraps у { data, _links }
}

export async function createRoom(accessToken: string, data: CreateRoomType) {
  try {
    const res = await apiClient.post(`${BASE_URL}/rooms`, data, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
      },
    });
    return res.data;
  } catch (error: any) {
    const message = error?.response?.data?.detail || error?.message || "Request failed";
    throw new Error(message);
  }
}

export async function joinRoom(accessToken: string, roomId: number) {
  try {
    const res = await apiClient.post(`${BASE_URL}/rooms/${roomId}/participants`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    });
    return res.data;
  } catch (error: any) {
    const message = error?.response?.data?.detail || error?.message || "Request failed";
    throw new Error(message);
  }
}
