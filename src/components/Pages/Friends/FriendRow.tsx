import Equalizer from "@/components/media/Equalizer";
import { Room } from "@/context/FriendsContext";
import { ArrowRight, Headphones, MessageCircle } from "lucide-react";

interface FriendRowProps {
  friend: any;
  // onJoinRoom: (r: Room) => void;
}

export function FriendRow({
  friend,
  // onJoinRoom
}: FriendRowProps) {
  const statusColor =
    friend.status === "listening" ? "#22C55E" : friend.status === "online" ? "#FF4D8D" : "#374151";

  return (
    <div
      className="flex items-center gap-4 p-4 rounded-xl transition-all hover:opacity-90 group"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <div className="relative shrink-0">
        <img
          src={friend.avatar}
          alt={friend.name}
          className="w-11 h-11 rounded-full object-cover"
          style={{
            filter: friend.status === "offline" ? "grayscale(0.6) brightness(0.7)" : "none",
          }}
        />
        <div
          className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2"
          style={{ background: statusColor, borderColor: "var(--card)" }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-white">{friend.name}</div>
        {friend.room ? (
          <div
            className="text-xs flex items-center gap-1.5"
            style={{ color: "var(--muted-foreground)" }}
          >
            <Headphones
              size={10}
              style={{ color: "#22C55E" }}
            />
            <span className="truncate">
              {friend.room.name} · {friend.room.currentSong.title}
            </span>
            {friend.status === "listening" && <Equalizer color={friend.room.accentColor} />}
          </div>
        ) : (
          <div
            className="text-xs flex items-center gap-1"
            style={{ color: statusColor }}
          >
            <div
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: statusColor }}
            />
            {friend.status === "online" ? "Online" : "Offline"}
          </div>
        )}
      </div>
      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          className="p-2 rounded-lg transition-all hover:opacity-80 cursor-pointer"
          style={{ background: "var(--secondary)" }}
        >
          <MessageCircle
            size={14}
            style={{ color: "var(--muted-foreground)" }}
          />
        </button>
        {friend.room && (
          <button
            // onClick={() => friend.room && onJoinRoom(friend.room)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
            style={{ background: `${friend.room.accentColor}22`, color: friend.room.accentColor }}
          >
            Join <ArrowRight size={11} />
          </button>
        )}
      </div>
    </div>
  );
}
