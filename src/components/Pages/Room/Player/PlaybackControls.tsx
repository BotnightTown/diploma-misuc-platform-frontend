"use client";

import { useRoomContext } from "@/context/RoomContext";
import { Pause, Play, Repeat, Shuffle, SkipBack, SkipForward } from "lucide-react";

const PlaybackControls = () => {
  const { isPlaying } = useRoomContext();

  return (
    <div className="flex items-center justify-center gap-5">
      {[Shuffle, SkipBack].map((Icon, i) => (
        <button
          key={i}
          className="transition-colors hover:text-white cursor-pointer"
          style={{ color: "var(--muted-foreground)" }}
        >
          <Icon size={i === 0 ? 16 : 20} />
        </button>
      ))}
      <button
        // onClick={onTogglePlay}
        className="w-14 h-14 rounded-full flex items-center justify-center transition-all hover:scale-105 cursor-pointer"
        style={{
          background: "linear-gradient(135deg, #45C270, #21CDC3)",
          boxShadow: "0 0 30px rgba(33,205,195,0.45)",
        }}
      >
        {isPlaying ? (
          <Pause
            size={22}
            className="text-white"
          />
        ) : (
          <Play
            size={22}
            className="text-white ml-0.5"
          />
        )}
      </button>
      {[SkipForward, Repeat].map((Icon, i) => (
        <button
          key={i}
          className="transition-colors hover:text-white cursor-pointer"
          style={{ color: "var(--muted-foreground)" }}
        >
          <Icon size={i === 0 ? 20 : 16} />
        </button>
      ))}
    </div>
  );
};

export default PlaybackControls;
