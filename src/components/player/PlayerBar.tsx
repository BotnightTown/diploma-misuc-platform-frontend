"use client";

import Link from "next/link";
import { usePlayer } from "@/context/PlayerContext";
import { formatDuration, getArtist } from "@/lib/mockData";
import VinylCover from "../media/VinylCover";
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart } from "lucide-react";
import { useMemo, MouseEvent } from "react";

const BAR_COUNT = 64;

// Deterministic pseudo-random bar heights per track so the waveform looks
// different from track to track but never flickers on re-render.
function useWaveformHeights(seed: string) {
  return useMemo(() => {
    let x = 0;
    for (let i = 0; i < seed.length; i++) x += seed.charCodeAt(i) * (i + 1);
    const heights: number[] = [];
    for (let i = 0; i < BAR_COUNT; i++) {
      x = (x * 9301 + 49297) % 233280;
      const rand = x / 233280;
      heights.push(0.25 + rand * 0.75);
    }
    return heights;
  }, [seed]);
}

export default function PlayerBar() {
  const { currentTrack, isPlaying, progress, togglePlay, seek } = usePlayer();
  const artist = currentTrack ? getArtist(currentTrack.artistId) : undefined;
  const heights = useWaveformHeights(currentTrack?.id ?? "idle");

  const handleScrub = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    seek((e.clientX - rect.left) / rect.width);
  };

  const elapsed = currentTrack ? Math.round(currentTrack.durationSec * progress) : 0;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 h-24 border-t border-violet-400/20 bg-[#0a0b14]/95 shadow-player backdrop-blur md:left-60">
      <div className="mx-auto grid h-full max-w-7xl grid-cols-[1fr_2fr_1fr] items-center gap-4 px-6">
        {/* Now playing */}
        <div className="flex min-w-0 items-center gap-3">
          {currentTrack ? (
            <>
              <VinylCover
                palette={artist?.palette ?? ["#2C2730", "#E3A857"]}
                className={`h-12 w-12 shrink-0 ${isPlaying ? "animate-spin-slow" : ""}`}
                rounded="rounded-full"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-ink">{currentTrack.title}</p>
                {artist && (
                  <Link
                    href={`/artist/${artist.id}`}
                    className="truncate text-xs text-muted hover:text-ink hover:underline"
                  >
                    {artist.name}
                  </Link>
                )}
              </div>
              <button
                aria-label="Улюблене"
                className="ml-1 shrink-0 text-faint hover:text-live"
              >
                <Heart className="h-4 w-4" />
              </button>
            </>
          ) : (
            <p className="text-sm text-faint">Оберіть трек, щоб почати відтворення</p>
          )}
        </div>

        {/* Controls + waveform */}
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-5">
            <button
              className="text-muted hover:text-ink disabled:opacity-30"
              disabled={!currentTrack}
              aria-label="Попередній трек"
            >
              <SkipBack className="h-4 w-4 fill-current" />
            </button>
            <button
              onClick={togglePlay}
              disabled={!currentTrack}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-white transition-transform hover:scale-105 disabled:opacity-30"
              aria-label={isPlaying ? "Пауза" : "Відтворити"}
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-bg" />
              ) : (
                <Play className="h-4 w-4 translate-x-[1px] fill-bg" />
              )}
            </button>
            <button
              className="text-muted hover:text-ink disabled:opacity-30"
              disabled={!currentTrack}
              aria-label="Наступний трек"
            >
              <SkipForward className="h-4 w-4 fill-current" />
            </button>
          </div>

          <div className="flex w-full items-center gap-2">
            <span className="w-9 shrink-0 text-right font-mono text-[11px] text-muted">
              {currentTrack ? formatDuration(elapsed) : "0:00"}
            </span>
            <div
              className="waveform w-full max-w-md cursor-pointer"
              onClick={currentTrack ? handleScrub : undefined}
              role="slider"
              aria-label="Перемотування"
              aria-valuenow={Math.round(progress * 100)}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              {heights.map((h, i) => (
                <span
                  key={i}
                  className={i / BAR_COUNT <= progress ? "played" : ""}
                  style={{ height: `${h * 100}%` }}
                />
              ))}
            </div>
            <span className="w-9 shrink-0 font-mono text-[11px] text-muted">
              {currentTrack ? formatDuration(currentTrack.durationSec) : "0:00"}
            </span>
          </div>
        </div>

        {/* Volume */}
        <div className="flex items-center justify-end gap-2 text-muted">
          <Volume2 className="h-4 w-4" />
          <div className="h-1 w-24 rounded-full bg-border">
            <div className="h-1 w-2/3 rounded-full bg-muted" />
          </div>
        </div>
      </div>
    </div>
  );
}
