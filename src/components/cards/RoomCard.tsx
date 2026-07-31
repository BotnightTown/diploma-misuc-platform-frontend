import { Users, Music, Lock, ArrowRight } from "lucide-react";
import { formatDuration, Room } from "../../../mock/src/data/mockData";
import LiveBadge from "../media/LiveBadge";
import Equalizer from "../media/Equalizer";

interface RoomCardProps {
  room: Room;
  // onJoin: (room: Room) => void;
  featured?: boolean;
}

export default function RoomCard({ room, featured = false }: RoomCardProps) {
  const progress = room.progress;
  const elapsed = Math.floor(room.currentSong.duration * progress);

  if (featured) {
    return (
      <div
        className="relative overflow-hidden rounded-2xl cursor-pointer group transition-all duration-300"
        style={{
          background: `linear-gradient(135deg, ${room.accentColor}18 0%, var(--card) 60%)`,
          border: "1px solid var(--border)",
        }}
        // onClick={() => onJoin(room)}
      >
        <div className="relative h-48 overflow-hidden">
          <img
            src={room.coverUrl}
            alt={room.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(to bottom, transparent 30%, var(--card) 100%)" }}
          />
          <div className="absolute top-3 left-3">
            <LiveBadge listeners={room.listeners} />
          </div>
          {!room.isPublic && (
            <div
              className="absolute top-3 right-3 p-1.5 rounded-full"
              style={{ background: "rgba(0,0,0,0.6)" }}
            >
              <Lock
                size={12}
                style={{ color: "var(--muted-foreground)" }}
              />
            </div>
          )}
        </div>
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3
              className="font-bold text-white text-base leading-tight"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              {room.name}
            </h3>
            <span
              className="text-xs whitespace-nowrap px-2 py-0.5 rounded-full"
              style={{ background: "var(--secondary)", color: "var(--secondary-foreground)" }}
            >
              {room.genre}
            </span>
          </div>
          <div className="flex items-center gap-2 mb-3">
            <Music
              size={11}
              style={{ color: "var(--muted-foreground)" }}
              className="shrink-0"
            />
            <span
              className="text-xs truncate"
              style={{ color: "var(--muted-foreground)" }}
            >
              {room.currentSong.title} — {room.currentSong.artist}
            </span>
            <Equalizer color={room.accentColor} />
          </div>
          <div
            className="w-full h-1 rounded-full mb-3 overflow-hidden"
            style={{ background: "rgba(255,255,255,0.08)" }}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${progress * 100}%`, background: room.accentColor }}
            />
          </div>
          <div className="flex items-center justify-between">
            <div className="flex -space-x-2">
              {room.members.slice(0, 4).map((m) => (
                <img
                  key={m.id}
                  src={m.avatar}
                  alt={m.name}
                  className="w-6 h-6 rounded-full border-2"
                  style={{ borderColor: "var(--card)" }}
                />
              ))}
              {room.members.length > 4 && (
                <div
                  className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-[9px] font-bold"
                  style={{
                    borderColor: "var(--card)",
                    background: "var(--secondary)",
                    color: "var(--muted-foreground)",
                  }}
                >
                  +{room.members.length - 4}
                </div>
              )}
            </div>
            <button
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white transition-all duration-200 hover:opacity-90 hover:scale-105"
              style={{ background: room.accentColor }}
            >
              Join <ArrowRight size={11} />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex gap-3 p-3 rounded-xl cursor-pointer group transition-all duration-200 hover:scale-[1.01]"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      // onClick={() => onJoin(room)}
    >
      <div className="relative shrink-0">
        <img
          src={room.currentSong.coverUrl}
          alt={room.currentSong.album}
          className="w-12 h-12 rounded-xl object-cover"
        />
        <div className="absolute -bottom-1 -right-1">
          <div
            className="live-dot w-3 h-3 rounded-full border-2"
            style={{ background: "#22C55E", borderColor: "var(--card)" }}
          />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span
            className="font-semibold text-sm text-white truncate"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            {room.name}
          </span>
          {!room.isPublic && (
            <Lock
              size={10}
              style={{ color: "var(--muted-foreground)" }}
              className="shrink-0"
            />
          )}
        </div>
        <div
          className="text-xs truncate mb-1"
          style={{ color: "var(--muted-foreground)" }}
        >
          {room.currentSong.title} · {room.currentSong.artist}
        </div>
        <div
          className="flex items-center gap-3 text-xs"
          style={{ color: "var(--muted-foreground)" }}
        >
          <span className="flex items-center gap-1">
            <Users size={10} />
            {room.listeners}
          </span>
          <span>
            {formatDuration(elapsed)} / {formatDuration(room.currentSong.duration)}
          </span>
          <Equalizer color={room.accentColor} />
        </div>
      </div>
      <button
        className="shrink-0 self-center px-2.5 py-1 rounded-full text-xs font-semibold opacity-0 group-hover:opacity-100 transition-all"
        style={{
          background: `${room.accentColor}25`,
          color: room.accentColor,
          border: `1px solid ${room.accentColor}50`,
        }}
      >
        Join
      </button>
    </div>
  );
}
