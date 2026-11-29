import { Room } from "@/context/SearchContext";
import { joinRoom } from "@/lib/api/rooms";
import { getAccessToken } from "@/lib/api/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Users, Lock } from "lucide-react";
import { getRoomCoverPreset } from "@/data/roomCovers";

const RoomCard = ({ room }: { room: Room }) => {
  const router = useRouter();
  const [joining, setJoining] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listenerCount = room._count.room_participants;
  const capacity = room.max_participants;
  const pct = Math.min(100, Math.round((listenerCount / capacity) * 100));
  const full = listenerCount >= capacity;
  const coverPreset = getRoomCoverPreset(room.cover_preset);

  const handleJoin = async () => {
    setJoining(true);
    setError(null);
    try {
      await joinRoom(getAccessToken() ?? "", room.id);
      router.push(`/room/${room.id}`);
    } catch (cause: unknown) {
      setError(cause instanceof Error ? cause.message : "Could not join this room.");
    } finally {
      setJoining(false);
    }
  };

  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-4 transition-all hover:opacity-95"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-4">
        <div
          aria-hidden="true"
          className="h-14 w-14 shrink-0 rounded-xl bg-cover bg-center"
          style={{
            background: coverPreset.value,
            ...(room.cover_url && room.cover_url !== "default_room_cover.png"
              ? { backgroundImage: `url("${room.cover_url}")` }
              : {}),
          }}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            {/* Live dot */}
            <span
              className="live-dot w-2 h-2 rounded-full shrink-0"
              style={{ background: "#22C55E" }}
            />
            <h3
              className="text-base font-bold text-white truncate"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              {room.title}
            </h3>
            {!room.is_public && (
              <Lock
                size={12}
                style={{ color: "var(--muted-foreground)" }}
                className="shrink-0"
              />
            )}
          </div>
          <p
            className="text-sm leading-snug"
            style={{ color: "var(--muted-foreground)" }}
          >
            {room.description}
          </p>
        </div>

        <button
          type="button"
          onClick={handleJoin}
          disabled={full || joining}
          className="shrink-0 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          style={{
            background: full ? "var(--secondary)" : "var(--primary)",
            color: full ? "var(--muted-foreground)" : "white",
          }}
        >
          {full ? "Full" : joining ? "Joining…" : "Join"}
        </button>
      </div>

      {error && (
        <p
          className="text-xs text-red-400"
          role="alert"
        >
          {error}
        </p>
      )}

      {room.genres.length > 0 && (
        <div
          className="flex items-center gap-2 text-sm"
          style={{ color: "var(--muted-foreground)" }}
        >
          <span className="text-[10px] font-bold tracking-widest uppercase">Genres</span>
          <span className="truncate">{room.genres.join(" · ")}</span>
        </div>
      )}

      {/* Bottom row: host + capacity */}
      <div className="flex items-center justify-between gap-4">
        {/* Host */}
        {room.users && (
          <div className="flex items-center gap-2">
            <img
              src={room.users.avatar_url}
              alt={room.users.username}
              className="w-6 h-6 rounded-full object-cover"
            />
            <span
              className="text-xs"
              style={{ color: "var(--muted-foreground)" }}
            >
              Hosted by <span className="text-white font-medium">{room.users.username}</span>
            </span>
          </div>
        )}

        {/* Capacity */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Users
            size={12}
            style={{ color: "var(--muted-foreground)" }}
          />
          <span
            className="text-xs tabular-nums"
            style={{ color: full ? "#EF4444" : "var(--muted-foreground)" }}
          >
            {listenerCount} / {capacity}
          </span>
          {/* Capacity bar */}
          <div
            className="w-20 h-1.5 rounded-full overflow-hidden"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${pct}%`,
                background: pct >= 90 ? "#EF4444" : pct >= 70 ? "#F59E0B" : "#21CDC3",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoomCard;
