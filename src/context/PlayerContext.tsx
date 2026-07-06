"use client";

import { createContext, useContext, useMemo, useState, ReactNode } from "react";
import { Track } from "@/types/MockTypes";

interface PlayerContextValue {
  currentTrack: Track | null;
  isPlaying: boolean;
  progress: number;
  play: (track: Track) => void;
  togglePlay: () => void;
  seek: (progress: number) => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0.35);

  const value = useMemo<PlayerContextValue>(
    () => ({
      currentTrack,
      isPlaying,
      progress,
      play: (track) => {
        setCurrentTrack(track);
        setIsPlaying(true);
        setProgress(0);
      },
      togglePlay: () => setIsPlaying((p) => (currentTrack ? !p : false)),
      seek: (p) => setProgress(Math.min(1, Math.max(0, p))),
    }),
    [currentTrack, isPlaying, progress],
  );

  return (
    <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}
