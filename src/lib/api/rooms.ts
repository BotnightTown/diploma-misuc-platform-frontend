import { CreateRoomType, RoomStateDTO } from "@/types/RoomTypes";
import { apiClient } from "./client";
import { getApiErrorMessage } from "./errors";

type MyRoom = Pick<
  RoomStateDTO["room"],
  "id" | "title" | "cover_url" | "cover_preset" | "is_active" | "max_participants" | "created_at"
>;

export type UpdateRoomInput = Partial<CreateRoomType>;

export async function fetchRoom(accessToken: string, roomId: number): Promise<RoomStateDTO> {
  try {
    const res = await apiClient.get(`/api/rooms/${roomId}`);
    return res.data.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error));
  }
}

export async function fetchMyRooms(): Promise<MyRoom[]> {
  const res = await apiClient.get<{ data: MyRoom[] }>("/api/rooms/mine");
  return res.data.data;
}

export async function createRoom(accessToken: string, data: CreateRoomType) {
  try {
    const res = await apiClient.post(`/api/rooms`, data);
    return res.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error));
  }
}

export async function joinRoom(accessToken: string, roomId: number) {
  try {
    const res = await apiClient.post(`/api/rooms/${roomId}/participants`, {});
    return res.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error));
  }
}

export async function leaveRoom(accessToken: string, roomId: number) {
  try {
    const res = await apiClient.delete(`/api/rooms/${roomId}/participants`);
    return res.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error));
  }
}

export async function updateRoom(accessToken: string, roomId: number, data: UpdateRoomInput) {
  try {
    const res = await apiClient.patch(`/api/rooms/${roomId}`, data);
    return res.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error));
  }
}

export async function sendMessage(body: string, roomId: number) {
  try {
    const res = await apiClient.post(`/api/rooms/${roomId}/messages`, { body });
    return res.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error));
  }
}
