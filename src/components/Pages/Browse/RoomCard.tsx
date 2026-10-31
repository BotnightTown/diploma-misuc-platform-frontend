import { Room, TRACKS } from "@/data/mockData";
import { Users, Lock } from "lucide-react";

const RoomCard = ({ room }: { room: Room }) => {
  const track = room.currentTrackId ? TRACKS[room.currentTrackId] : null;
  const host = room.participants.find((p) => p.role === "host");
  const capacity = room.maxCapacity;
  const pct = Math.round((room.listenerCount / capacity) * 100);
  const full = room.listenerCount >= capacity;

  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-4 transition-all hover:opacity-95"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-4">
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
            {!room.isPublic && (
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
          disabled={full}
          className="shrink-0 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          style={{
            background: full ? "var(--secondary)" : "var(--primary)",
            color: full ? "var(--muted-foreground)" : "white",
          }}
        >
          {full ? "Full" : "Join"}
        </button>
      </div>

      {/* Now playing */}
      {track && (
        <div
          className="flex items-center gap-2 text-sm"
          style={{ color: "var(--muted-foreground)" }}
        >
          <span
            className="text-[10px] font-bold tracking-widest uppercase"
            style={{ color: "var(--muted-foreground)" }}
          >
            Now playing
          </span>
          <span className="text-white font-medium truncate">{track.title}</span>
          <span>·</span>
          <span className="truncate">{track.artist}</span>
        </div>
      )}

      {/* Bottom row: host + capacity */}
      <div className="flex items-center justify-between gap-4">
        {/* Host */}
        {host && (
          <div className="flex items-center gap-2">
            <img
              src={host.avatar}
              alt={host.username}
              className="w-6 h-6 rounded-full object-cover"
            />
            <span
              className="text-xs"
              style={{ color: "var(--muted-foreground)" }}
            >
              Hosted by <span className="text-white font-medium">{host.username}</span>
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
            {room.listenerCount} / {capacity}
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
