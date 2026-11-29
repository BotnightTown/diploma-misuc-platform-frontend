"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { Track } from "@/types/library";

interface PlayerContextValue {
  currentTrack: Track | null;
  isActive: boolean;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  play: (track: Track) => void;
  deactivate: () => void;
  togglePlay: () => void;
  pause: () => void;
  seek: (seconds: number) => void;
  syncTime: (seconds: number) => void;
  setDuration: (seconds: number) => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const play = useCallback((track: Track) => {
    setCurrentTrack(track);
    setIsActive(true);
    setIsPlaying(true);
    setCurrentTime(0);
    setDuration(track.duration_seconds);
  }, []);

  const deactivate = useCallback(() => {
    setIsActive(false);
    setIsPlaying(false);
  }, []);
  const togglePlay = useCallback(() => {
    setIsPlaying((playing) => (currentTrack ? !playing : false));
  }, [currentTrack]);

  const pause = useCallback(() => setIsPlaying(false), []);
  const seek = useCallback((seconds: number) => setCurrentTime(Math.max(0, seconds)), []);
  const syncTime = useCallback((seconds: number) => setCurrentTime(Math.max(0, seconds)), []);
  const updateDuration = useCallback(
    (seconds: number) => setDuration(Number.isFinite(seconds) ? Math.max(0, seconds) : 0),
    [],
  );

  const value = useMemo<PlayerContextValue>(
    () => ({
      currentTrack,
      isActive,
      isPlaying,
      currentTime,
      duration,
      play,
      deactivate,
      togglePlay,
      pause,
      seek,
      syncTime,
      setDuration: updateDuration,
    }),
    [
      currentTrack,
      isActive,
      isPlaying,
      currentTime,
      duration,
      play,
      deactivate,
      togglePlay,
      pause,
      seek,
      syncTime,
      updateDuration,
    ],
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}
