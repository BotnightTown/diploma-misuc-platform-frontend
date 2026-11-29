"use client";

import { useState } from "react";
import { ListPlus, Check, Music, Pause, Play } from "lucide-react";
import { useActiveRoomQueue } from "@/hooks/useActiveRoomQueue";
import { usePlayer } from "@/context/PlayerContext";
import type { Track } from "@/types/library";
import { formatDuration } from "@/lib/formatDuration";

export default function SongRow({ track, index }: { track: Track; index?: number }) {
  const { activeRoomId, addToQueue } = useActiveRoomQueue();
  const { currentTrack, isActive, isPlaying, play, togglePlay } = usePlayer();
  const [justAdded, setJustAdded] = useState(false);
  const isCurrentTrack = currentTrack?.id === track.id && isActive;

  const handlePlay = () => {
    if (isCurrentTrack) togglePlay();
    else play(track);
  };

  const handleAddToQueue = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeRoomId) return;
    if (addToQueue(track.id)) {
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 1500);
    }
  };

  return (
    <div className="group flex items-center gap-3 px-3 py-2 rounded-xl transition-colors hover:bg-white/5 cursor-default">
      {index !== undefined && (
        <span
          className="w-4 text-xs font-medium text-right tabular-nums shrink-0"
          style={{ color: "var(--muted-foreground)" }}
        >
          {index + 1}
        </span>
      )}

      <div
        className="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center overflow-hidden"
        style={{ background: "var(--secondary)" }}
      >
        {track.cover_url ? (
          <img
            src={track.cover_url}
            alt=""
            className="w-full h-full object-cover"
          />
        ) : (
          <Music
            size={16}
            style={{ color: "var(--muted-foreground)" }}
          />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-white truncate">{track.title}</p>
        <p
          className="text-xs truncate"
          style={{ color: "var(--muted-foreground)" }}
        >
          {track.artist}
        </p>
      </div>

      <span
        className="text-xs tabular-nums shrink-0 hidden sm:block"
        style={{ color: "var(--muted-foreground)" }}
      >
        {formatDuration(track.duration_seconds)}
      </span>

      <button
        type="button"
        onClick={handlePlay}
        aria-label={isCurrentTrack && isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
        title={isCurrentTrack && isPlaying ? "Pause track" : "Play track"}
        className="shrink-0 cursor-pointer rounded-lg p-1.5 text-white transition-colors hover:bg-white/10"
      >
        {isCurrentTrack && isPlaying ? <Pause size={15} /> : <Play size={15} />}
      </button>

      <button
        onClick={handleAddToQueue}
        disabled={!activeRoomId}
        title={
          activeRoomId ? "Додати в чергу кімнати" : "Приєднайтесь до кімнати, щоб додавати в чергу"
        }
        className="shrink-0 p-1.5 rounded-lg transition-all opacity-0 group-hover:opacity-100 disabled:opacity-0 sm:disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
        style={{
          background: justAdded ? "rgba(34,197,94,0.2)" : "rgba(33,205,195,0.15)",
          color: justAdded ? "#22C55E" : "#21CDC3",
        }}
      >
        {justAdded ? <Check size={15} /> : <ListPlus size={15} />}
      </button>
    </div>
  );
}
