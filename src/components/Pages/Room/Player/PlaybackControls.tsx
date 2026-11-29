"use client";

import { useRoomContext } from "@/context/RoomContext";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";

const PlaybackControls = () => {
  const {
    room,
    isPlaying,
    socketConnected,
    canSkipCurrentTrack,
    resumePlayback,
    pausePlayback,
    seekPlayback,
    skipCurrentTrack,
  } = useRoomContext();
  const hasTrack = !!room?.playback?.track;

  return (
    <div className="flex items-center justify-center gap-5">
      <button
        type="button"
        title="Restart track"
        aria-label="Restart track"
        onClick={() => seekPlayback(0)}
        disabled={!hasTrack || !socketConnected}
        className="transition-colors hover:text-white disabled:opacity-40"
        style={{ color: "var(--muted-foreground)" }}
      >
        <SkipBack size={20} />
      </button>
      <button
        type="button"
        onClick={() => (isPlaying ? pausePlayback() : resumePlayback())}
        disabled={!hasTrack || !socketConnected}
        aria-label={isPlaying ? "Pause playback" : "Start playback"}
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
      <button
        type="button"
        title="Skip track"
        aria-label="Skip track"
        onClick={skipCurrentTrack}
        disabled={!canSkipCurrentTrack || !socketConnected}
        className="transition-colors hover:text-white disabled:opacity-40"
        style={{ color: "var(--muted-foreground)" }}
      >
        <SkipForward size={20} />
      </button>
    </div>
  );
};

export default PlaybackControls;
