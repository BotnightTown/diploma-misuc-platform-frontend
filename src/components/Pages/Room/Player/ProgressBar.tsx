"use client";

import { useRoomContext } from "@/context/RoomContext";

const ProgressBar = () => {
  const { room, progress, elapsed } = useRoomContext();
  return (
    <div>
      <div
        className="w-full h-1.5 rounded-full mb-2 overflow-hidden cursor-pointer"
        style={{ background: "rgba(255,255,255,0.1)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{
            width: `${progress * 100}%`,
            background: "linear-gradient(to right, #45C270, #21CDC3)",
          }}
        />
      </div>
      <div
        className="flex justify-between text-[11px] tabular-nums"
        style={{ color: "var(--muted-foreground)" }}
      >
        <span>{elapsed}</span>
        <span>{room?.playback?.track?.duration_seconds}</span>
      </div>
    </div>
  );
};

export default ProgressBar;
