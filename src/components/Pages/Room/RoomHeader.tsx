"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import LiveBadge from "@/components/media/LiveBadge";
import { useRoomContext } from "@/context/RoomContext";
import { getRoomCoverPreset } from "@/data/roomCovers";
import { Clock, LogOut, Settings, Share2, UserPlus, X } from "lucide-react";

const RoomHeader = () => {
  const router = useRouter();
  const { room, formatSessionDuration, isHost, roomError, leaveActiveRoom, updateRoomSettings } =
    useRoomContext();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [allowChat, setAllowChat] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  if (!room) return null;

  const getRoomUrl = () => `${window.location.origin}/room/${room.room.id}`;

  const copyRoomLink = async () => {
    try {
      await navigator.clipboard.writeText(getRoomUrl());
      setMessage("Room link copied.");
    } catch (error) {
      console.error("Could not copy room link:", error);
      setMessage("Could not copy the room link.");
    }
  };

  const shareRoom = async () => {
    if (!navigator.share) {
      await copyRoomLink();
      return;
    }
    try {
      await navigator.share({ title: room.room.title, url: getRoomUrl() });
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        console.error("Could not share room:", error);
        setMessage("Could not share the room.");
      }
    }
  };

  const openSettings = () => {
    setTitle(room.room.title);
    setDescription(room.room.description);
    setAllowChat(room.room.allow_chat);
    setMessage(null);
    setSettingsOpen(true);
  };

  const saveSettings = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    setMessage(null);
    try {
      await updateRoomSettings({ title, description, allow_chat: allowChat });
      setSettingsOpen(false);
      setMessage("Room settings saved.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not save room settings.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleLeave = async () => {
    try {
      await leaveActiveRoom();
      router.replace("/browse");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not leave this room.");
    }
  };

  return (
    <>
      <div
        className="relative z-10 flex items-center justify-between px-8 py-4"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="h-10 w-10 shrink-0 rounded-xl bg-cover bg-center"
            aria-hidden="true"
            style={{
              background: getRoomCoverPreset(room.room.cover_preset).value,
              ...(room.room.cover_url && room.room.cover_url !== "default_room_cover.png"
                ? { backgroundImage: `url("${room.room.cover_url}")` }
                : {}),
            }}
          />
          <LiveBadge listeners={room.participants.length} />
          <div className="min-w-0">
            <h1 className="text-lg font-extrabold text-white leading-tight truncate">
              {room.room.title}
            </h1>
            <p className="text-xs truncate text-muted-foreground">{room.room.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div className="text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-(--secondary) text-muted-foreground">
            <Clock size={11} />
            <span>{formatSessionDuration(room.room.created_at)} session</span>
          </div>
          <button
            type="button"
            onClick={shareRoom}
            aria-label="Share room"
            title="Share room"
            className="p-2 rounded-full hover:opacity-75 transition-opacity bg-(--secondary)"
          >
            <Share2
              size={15}
              className="text-muted-foreground"
            />
          </button>
          <button
            type="button"
            onClick={copyRoomLink}
            aria-label="Copy invite link"
            title="Copy invite link"
            className="p-2 rounded-full hover:opacity-75 transition-opacity bg-(--secondary)"
          >
            <UserPlus
              size={15}
              className="text-muted-foreground"
            />
          </button>
          <button
            type="button"
            onClick={openSettings}
            disabled={!isHost}
            aria-label="Room settings"
            title={isHost ? "Room settings" : "Only the host can edit room settings"}
            className="p-2 rounded-full hover:opacity-75 transition-opacity bg-(--secondary) disabled:opacity-40"
          >
            <Settings
              size={15}
              className="text-muted-foreground"
            />
          </button>
          <button
            type="button"
            onClick={handleLeave}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all hover:opacity-80"
            style={{
              background: "rgba(239,68,68,0.15)",
              color: "#EF4444",
              border: "1px solid rgba(239,68,68,0.25)",
            }}
          >
            <LogOut size={12} /> Leave
          </button>
        </div>
      </div>
      {message && (
        <p
          className="px-8 py-1 text-xs text-muted-foreground"
          role="status"
        >
          {message}
        </p>
      )}
      {roomError && (
        <p
          className="px-8 py-1 text-xs text-red-400"
          role="alert"
        >
          {roomError}
        </p>
      )}
      {settingsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <form
            onSubmit={saveSettings}
            role="dialog"
            aria-modal="true"
            aria-labelledby="room-settings-title"
            className="w-full max-w-md rounded-2xl border border-(--border) bg-(--sidebar) p-6 text-white"
          >
            <div className="mb-5 flex items-center justify-between">
              <h2
                id="room-settings-title"
                className="text-lg font-bold"
              >
                Room settings
              </h2>
              <button
                type="button"
                aria-label="Close settings"
                onClick={() => setSettingsOpen(false)}
              >
                <X size={18} />
              </button>
            </div>
            <label className="mb-3 block text-sm">
              Room name
              <input
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                minLength={2}
                maxLength={50}
                required
                className="mt-1 w-full rounded-lg border border-(--border) bg-black/20 px-3 py-2"
              />
            </label>
            <label className="mb-4 block text-sm">
              Description
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                maxLength={200}
                rows={3}
                className="mt-1 w-full rounded-lg border border-(--border) bg-black/20 px-3 py-2"
              />
            </label>
            <label className="mb-5 flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={allowChat}
                onChange={(event) => setAllowChat(event.target.checked)}
              />
              Allow chat messages
            </label>
            {message && (
              <p
                className="mb-3 text-xs text-red-400"
                role="alert"
              >
                {message}
              </p>
            )}
            <button
              type="submit"
              disabled={isSaving}
              className="w-full rounded-lg bg-(--primary) px-4 py-2 font-semibold disabled:opacity-50"
            >
              {isSaving ? "Saving…" : "Save settings"}
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default RoomHeader;
