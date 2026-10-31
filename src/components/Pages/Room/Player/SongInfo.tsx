"use client";

import { useRoomContext } from "@/context/RoomContext";

const SongInfo = () => {
  const { room } = useRoomContext();
  return (
    <div className="text-center">
      <h2
        className="text-2xl font-extrabold text-white mb-1"
        style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
      >
        {room?.playback?.track?.title}
      </h2>
      <p
        className="text-base"
        style={{ color: "var(--muted-foreground)" }}
      >
        {room?.playback?.track?.artists.name}
      </p>
      <p
        className="text-sm opacity-60"
        style={{ color: "var(--muted-foreground)" }}
      >
        {room?.playback?.track?.albums.title}
      </p>
    </div>
  );
};

export default SongInfo;
