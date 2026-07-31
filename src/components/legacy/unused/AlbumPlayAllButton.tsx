"use client";

import { usePlayer } from "@/context/PlayerContext";
import { Track } from "@/types/MockTypes";
import { Play, Pause, Shuffle } from "lucide-react";

export default function AlbumPlayAllButton({ tracks }: { tracks: Track[] }) {
  const { currentTrack, isPlaying, play, togglePlay } = usePlayer();
  const trackIds = tracks.map((t) => t.id);
  const isThisPlaying = isPlaying && !!currentTrack && trackIds.includes(currentTrack.id);

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => (isThisPlaying ? togglePlay() : tracks[0] && play(tracks[0]))}
        className="flex items-center gap-2 rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent-hover"
      >
        {isThisPlaying ? (
          <Pause className="h-4 w-4 fill-bg" />
        ) : (
          <Play className="h-4 w-4 fill-bg" />
        )}
        {isThisPlaying ? "Пауза" : "Відтворити все"}
      </button>
      <button
        aria-label="Перемішати"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:text-ink"
      >
        <Shuffle className="h-4 w-4" />
      </button>
    </div>
  );
}
