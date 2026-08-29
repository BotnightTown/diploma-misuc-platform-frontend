"use client";

import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, ArrowRight } from "lucide-react";
import { useState } from "react";
import { fmtDuration, Room, TRACKS } from "@/data/mockData";

interface NowPlayingBarProps {
  room: Room;
  isPlaying: boolean;
  onTogglePlay?: () => void;
  onGoToRoom?: () => void;
}

export default function PlayerBar({
  room,
  isPlaying,
  onTogglePlay = () => {
    throw new Error("Function not implemented.");
  },
  onGoToRoom = () => {
    throw new Error("Function not implemented.");
  },
}: NowPlayingBarProps) {
  const track = room?.currentTrackId ? TRACKS[room.currentTrackId as any] : TRACKS[0];
  const [progress] = useState(0.35);

  if (!track) return null;

  const elapsed = Math.floor(track.durationSecs * progress);

  return (
    <div
      className="flex items-center gap-4 px-6 py-3 shrink-0"
      style={{
        background: "rgba(15,17,23,0.96)",
        backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(124,92,255,0.2)",
      }}
    >
      {/* Track info */}
      <div className="flex items-center gap-3 w-64 shrink-0">
        <div className="relative">
          <div
            className="w-11 h-11 rounded-xl shrink-0 flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #7C5CFF, #FF4D8D)" }}
          >
            {isPlaying}
          </div>
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-white truncate">{track.title}</div>
          <div
            className="text-xs truncate"
            style={{ color: "var(--muted-foreground)" }}
          >
            {track.artist}
          </div>
        </div>
        <button className="shrink-0 ml-1">
          <Heart
            size={14}
            style={{ color: "var(--muted-foreground)" }}
            className="hover:text-red-400 transition-colors"
          />
        </button>
      </div>

      {/* Controls */}
      <div className="flex-1 flex flex-col items-center gap-1.5 max-w-lg mx-auto">
        <div className="flex items-center gap-4">
          <button
            style={{ color: "var(--muted-foreground)" }}
            className="hover:text-white transition-colors"
          >
            <SkipBack size={16} />
          </button>
          <button
            onClick={onTogglePlay}
            className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-105"
            style={{ background: "var(--primary)" }}
          >
            {isPlaying ? (
              <Pause
                size={15}
                className="text-white"
              />
            ) : (
              <Play
                size={15}
                className="text-white ml-0.5"
              />
            )}
          </button>
          <button
            style={{ color: "var(--muted-foreground)" }}
            className="hover:text-white transition-colors"
          >
            <SkipForward size={16} />
          </button>
        </div>
        <div className="w-full flex items-center gap-2">
          <span
            className="text-[10px] tabular-nums"
            style={{ color: "var(--muted-foreground)" }}
          >
            {fmtDuration(elapsed)}
          </span>
          <div
            className="flex-1 h-1 rounded-full overflow-hidden"
            style={{ background: "rgba(255,255,255,0.1)" }}
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${progress * 100}%`,
                background: "linear-gradient(to right, #7C5CFF, #FF4D8D)",
              }}
            />
          </div>
          <span
            className="text-[10px] tabular-nums"
            style={{ color: "var(--muted-foreground)" }}
          >
            {fmtDuration(track.durationSecs)}
          </span>
        </div>
      </div>

      {/* Right */}
      <div className="w-64 shrink-0 flex items-center justify-end gap-4">
        <div
          className="flex items-center gap-2 text-xs"
          style={{ color: "var(--muted-foreground)" }}
        >
          <span>{room?.listenerCount} listening</span>
        </div>
        <div
          className="flex items-center gap-1.5"
          style={{ color: "var(--muted-foreground)" }}
        >
          <Volume2 size={14} />
          <div
            className="w-20 h-1 rounded-full overflow-hidden"
            style={{ background: "rgba(255,255,255,0.1)" }}
          >
            <div
              className="h-full w-3/4 rounded-full"
              style={{ background: "rgba(255,255,255,0.35)" }}
            />
          </div>
        </div>
        <button
          onClick={onGoToRoom}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all hover:opacity-90"
          style={{
            background: "rgba(124,92,255,0.15)",
            color: "#A89AFF",
            border: "1px solid rgba(124,92,255,0.3)",
          }}
        >
          {room?.title} <ArrowRight size={11} />
        </button>
      </div>
    </div>
  );
}
