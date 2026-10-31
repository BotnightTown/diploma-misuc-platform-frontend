"use client";

import LiveBadge from "@/components/media/LiveBadge";
import { useRoomContext } from "@/context/RoomContext";
import { getRoomCoverPreset } from "@/data/roomCovers";
import { Clock, LogOut, Settings, Share2, UserPlus } from "lucide-react";

const RoomHeader = () => {
  const { room, formatSessionDuration } = useRoomContext();
  return (
    <div
      className="relative z-10 flex items-center justify-between px-8 py-4"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <div className="flex items-center gap-3">
        <div
          className="h-10 w-10 shrink-0 rounded-xl bg-cover bg-center"
          aria-hidden="true"
          style={{
            background: getRoomCoverPreset(room?.room.cover_preset).value,
            ...(room?.room.cover_url && room.room.cover_url !== "default_room_cover.png"
              ? { backgroundImage: `url("${room.room.cover_url}")` }
              : {}),
          }}
        />
        <LiveBadge listeners={room?.participants.length} />
        <div>
          <h1
            className="text-lg font-extrabold text-white leading-tight"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            {room?.room.title}
          </h1>
          <p
            className="text-xs"
            style={{ color: "var(--muted-foreground)" }}
          >
            {room?.room.description}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div
          className="text-xs flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{
            background: "var(--secondary)",
            color: "var(--muted-foreground)",
          }}
        >
          <Clock size={11} />
          <span>{formatSessionDuration(String(room?.room.created_at))} session</span>
        </div>
        {[Share2, UserPlus, Settings].map((Icon, i) => (
          <button
            key={i}
            className="p-2 rounded-full hover:opacity-75 transition-opacity cursor-pointer"
            style={{ background: "var(--secondary)" }}
          >
            <Icon
              size={15}
              style={{ color: "var(--muted-foreground)" }}
            />
          </button>
        ))}
        <button
          // onClick={onLeave}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all hover:opacity-80 cursor-pointer"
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
  );
};

export default RoomHeader;
