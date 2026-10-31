"use client";

import { useRoomContext } from "@/context/RoomContext";
import { Crown } from "lucide-react";

const AlbumArt = () => {
  const { accentColor, room } = useRoomContext();

  return (
    <div className="relative">
      <div
        className="w-full aspect-square rounded-2xl overflow-hidden"
        style={{
          boxShadow: `0 0 80px ${accentColor}35, 0 20px 60px rgba(0,0,0,0.6)`,
        }}
      >
        <img
          src={room?.playback?.track?.albums.cover_url}
          alt={room?.playback?.track?.title}
          className="w-full h-full object-cover"
          style={{
            // filter: isPlaying ? "none" : "brightness(0.7)",
            transition: "filter 0.5s ease",
          }}
        />
      </div>
      <div
        className="absolute -bottom-3 -right-3 flex items-center gap-2 px-3 py-1.5 rounded-full"
        style={{
          background: "var(--card)",
          border: `1px solid ${accentColor}35`,
        }}
      >
        <Crown
          size={12}
          style={{ color: "#F59E0B" }}
        />
        {/* <span className="text-xs font-semibold text-white">{room.host.name.split(" ")[0]}</span> */}
      </div>
    </div>
  );
};

export default AlbumArt;
