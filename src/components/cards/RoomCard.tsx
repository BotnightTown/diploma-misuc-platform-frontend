import { Room, TRACKS } from "@/data/mockData";
import { Users, Music, Lock, ArrowRight } from "lucide-react";

interface RoomCardProps {
  room: Room;
  featured?: boolean;
}

export default function RoomCard({ room, featured = false }: RoomCardProps) {
  const track = room.currentTrackId ? TRACKS[room.currentTrackId as any] : null;
  const pct = Math.min(100, (room.listenerCount / room.maxCapacity) * 100);
  const barColor = pct >= 90 ? "#EF4444" : pct >= 70 ? "#F59E0B" : "#22C55E";

  if (featured) {
    return (
      <div
        className="relative overflow-hidden rounded-2xl cursor-pointer group transition-all duration-300 hover:scale-[1.01]"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 80% 0%, rgba(124,92,255,0.12) 0%, transparent 70%)",
          }}
        />
        <div className="relative p-5">
          <div className="flex items-start gap-4 mb-3">
            <div
              className="w-16 h-16 rounded-xl shrink-0 flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, rgba(124,92,255,0.3), rgba(255,77,141,0.3))",
              }}
            >
              <Music
                size={22}
                style={{ color: "#A89AFF" }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wide"
                  style={{ color: "#22C55E" }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full inline-block"
                    style={{ background: "#22C55E" }}
                  />
                  LIVE
                </span>
                {!room.isPublic && (
                  <Lock
                    size={10}
                    style={{ color: "var(--muted-foreground)" }}
                  />
                )}
              </div>
              <h3
                className="font-bold text-white text-base leading-tight mb-0.5"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                {room.title}
              </h3>
              {room.description && (
                <p
                  className="text-xs line-clamp-1"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {room.description}
                </p>
              )}
            </div>
          </div>
          {track && (
            <div
              className="flex items-center gap-2 mb-3 px-3 py-2 rounded-xl"
              style={{ background: "var(--secondary)" }}
            >
              <Music
                size={11}
                style={{ color: "var(--muted-foreground)" }}
                className="shrink-0"
              />
              <span
                className="text-xs truncate flex-1"
                style={{ color: "var(--muted-foreground)" }}
              >
                {track.title} — {track.artist}
              </span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <div
              className="flex items-center gap-1.5 text-xs"
              style={{ color: "var(--muted-foreground)" }}
            >
              <Users size={11} />
              <span>
                {room.listenerCount} / {room.maxCapacity}
              </span>
            </div>
            <button
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white transition-all hover:opacity-90 cursor-pointer"
              style={{ background: "var(--primary)" }}
            >
              Join <ArrowRight size={11} />
            </button>
          </div>
          <div
            className="mt-2 w-full h-1 rounded-full overflow-hidden"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <div
              className="h-full rounded-full"
              style={{ width: `${pct}%`, background: barColor }}
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex gap-3 p-3 rounded-xl cursor-pointer group transition-all duration-200 hover:scale-[1.01]"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <div
        className="relative shrink-0 w-12 h-12 rounded-xl flex items-center justify-center"
        style={{ background: "var(--secondary)" }}
      >
        <Music
          size={18}
          style={{ color: "#7C5CFF" }}
        />
        <div
          className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2"
          style={{ background: "#22C55E", borderColor: "var(--card)" }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span
            className="font-semibold text-sm text-white truncate"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            {room.title}
          </span>
          {!room.isPublic && (
            <Lock
              size={10}
              style={{ color: "var(--muted-foreground)" }}
              className="shrink-0"
            />
          )}
        </div>
        {track && (
          <div
            className="text-xs truncate mb-1"
            style={{ color: "var(--muted-foreground)" }}
          >
            {track.title} · {track.artist}
          </div>
        )}
        <div
          className="flex items-center gap-1.5 text-xs"
          style={{ color: "var(--muted-foreground)" }}
        >
          <Users size={10} />
          <span>
            {room.listenerCount} / {room.maxCapacity}
          </span>
        </div>
      </div>
      <button
        className="shrink-0 self-center px-2.5 py-1 rounded-full text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
        style={{
          background: "rgba(124,92,255,0.18)",
          color: "#A89AFF",
          border: "1px solid rgba(124,92,255,0.35)",
        }}
      >
        Join
      </button>
    </div>
  );
}
