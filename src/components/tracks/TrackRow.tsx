"use client";

import Link from "next/link";
import { Track } from "@/lib/types";
import { formatCount, formatDuration, getArtist } from "@/lib/mockData";
import { usePlayer } from "@/context/PlayerContext";
import { Play, Pause, Heart } from "lucide-react";

interface TrackRowProps {
  track: Track;
  index: number;
  showArtist?: boolean;
}

export default function TrackRow({ track, index, showArtist = true }: TrackRowProps) {
  const { currentTrack, isPlaying, play, togglePlay } = usePlayer();
  const artist = getArtist(track.artistId);
  const isCurrent = currentTrack?.id === track.id;
  const isThisPlaying = isCurrent && isPlaying;

  return (
    <div
      className={`group grid grid-cols-[2rem_1fr_auto_auto] items-center gap-4 rounded-lg px-3 py-2.5 transition-colors hover:bg-surface-hover ${
        isCurrent ? "bg-surface-hover" : ""
      }`}
    >
      <button
        onClick={() => (isThisPlaying ? togglePlay() : play(track))}
        className="flex h-6 w-6 items-center justify-center text-muted transition-colors hover:text-ink"
        aria-label={isThisPlaying ? "Пауза" : "Відтворити"}
      >
        <span className={`font-mono text-sm ${isCurrent ? "hidden" : "group-hover:hidden"}`}>
          {track.trackNumber}
        </span>
        <span className={`${isCurrent ? "flex" : "hidden group-hover:flex"}`}>
          {isThisPlaying ? (
            <Pause className="h-4 w-4 fill-ink" />
          ) : (
            <Play className="h-4 w-4 fill-ink" />
          )}
        </span>
      </button>

      <div className="min-w-0">
        <p className={`truncate font-medium ${isCurrent ? "text-accent" : "text-ink"}`}>
          {track.title}
        </p>
        {showArtist && artist && (
          <Link
            href={`/artist/${artist.id}`}
            onClick={(e) => e.stopPropagation()}
            className="truncate text-sm text-muted transition-colors hover:text-ink hover:underline"
          >
            {artist.name}
          </Link>
        )}
      </div>

      <span className="hidden font-mono text-sm text-muted sm:inline">
        {formatCount(track.plays)}
      </span>

      <div className="flex items-center gap-3">
        <button
          aria-label="Додати в улюблене"
          className="text-faint opacity-0 transition-all hover:text-live group-hover:opacity-100"
        >
          <Heart className="h-4 w-4" />
        </button>
        <span className="font-mono text-sm text-muted">{formatDuration(track.durationSec)}</span>
      </div>
    </div>
  );
}
