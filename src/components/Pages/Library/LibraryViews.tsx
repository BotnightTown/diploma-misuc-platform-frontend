"use client";

import { useEffect, useState } from "react";
import { Music, ListPlus, Check, Pause, Play } from "lucide-react";
import { apiClient } from "@/lib/api/client";
import { getApiErrorMessage } from "@/lib/api/errors";
import { useActiveRoomQueue } from "@/hooks/useActiveRoomQueue";
import { usePlayer } from "@/context/PlayerContext";
import type { Track as PlayableTrack } from "@/types/library";
import { formatDuration } from "@/lib/formatDuration";

interface TrackDetails {
  id: number;
  title: string;
  duration_seconds: number;
  genre: string;
  bpm: number;
  audio_url: string;
  artists: { id: number; name: string };
  albums: { id: number; title: string; cover_url: string | null };
}

export function TrackView({ trackId }: { trackId: string }) {
  const parsedTrackId = Number(trackId);
  const isValidTrackId = Number.isInteger(parsedTrackId) && parsedTrackId > 0;
  const [track, setTrack] = useState<TrackDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);
  const { activeRoomId, activeRoomTitle, addToQueue } = useActiveRoomQueue();
  const { currentTrack, isActive, isPlaying, play, togglePlay } = usePlayer();

  useEffect(() => {
    if (!isValidTrackId) return;

    let active = true;
    apiClient
      .get<{ data: TrackDetails }>(`/api/tracks/${parsedTrackId}`)
      .then(({ data }) => {
        if (active) setTrack(data.data);
      })
      .catch((cause: unknown) => {
        if (active) setError(getApiErrorMessage(cause));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [parsedTrackId, isValidTrackId]);

  const handleAddToQueue = () => {
    if (!track || !activeRoomId || !addToQueue(track.id)) return;
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1500);
  };

  const handlePlay = () => {
    if (!track) return;
    if (currentTrack?.id === track.id && isActive) {
      togglePlay();
      return;
    }

    const playableTrack: PlayableTrack = {
      id: track.id,
      title: track.title,
      artist: track.artists.name,
      duration_seconds: track.duration_seconds,
      cover_url: track.albums.cover_url,
      audio_url: track.audio_url,
      genre: track.genre,
      bpm: track.bpm,
    };
    play(playableTrack);
  };

  if (!isValidTrackId)
    return (
      <p
        className="p-8 text-red-400"
        role="alert"
      >
        Invalid track.
      </p>
    );
  if (loading)
    return (
      <p
        className="p-8 text-muted-foreground"
        role="status"
      >
        Loading track…
      </p>
    );
  if (error)
    return (
      <p
        className="p-8 text-red-400"
        role="alert"
      >
        {error}
      </p>
    );
  if (!track) return <p className="p-8 text-muted-foreground">Track not found.</p>;

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-6 px-6 py-10 pb-32">
      <div className="flex items-center gap-5">
        <div className="flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-secondary">
          {track.albums.cover_url ? (
            <img
              src={track.albums.cover_url}
              alt=""
              className="h-full w-full object-cover"
            />
          ) : (
            <Music
              size={36}
              className="text-muted-foreground"
            />
          )}
        </div>
        <div>
          <p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">Track</p>
          <h1 className="text-3xl font-bold text-white">{track.title}</h1>
          <p className="mt-1 text-muted-foreground">
            {track.artists.name} · {track.albums.title}
          </p>
        </div>
      </div>
      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
        <span>{track.genre}</span>
        <span>{track.bpm} BPM</span>
        <span>{formatDuration(track.duration_seconds)}</span>
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handlePlay}
          className="flex w-fit cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white"
          style={{ background: "var(--primary)" }}
        >
          {currentTrack?.id === track.id && isActive && isPlaying ? (
            <Pause size={16} />
          ) : (
            <Play size={16} />
          )}
          {currentTrack?.id === track.id && isActive && isPlaying ? "Pause track" : "Play track"}
        </button>
        <button
          type="button"
          onClick={handleAddToQueue}
          disabled={!activeRoomId}
          title={activeRoomId ? `Add to ${activeRoomTitle ?? "active room"}` : "Join a room first"}
          className="flex w-fit items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
          style={{ background: "var(--primary)" }}
        >
          {added ? <Check size={16} /> : <ListPlus size={16} />}
          {added ? "Added to queue" : "Add to active room"}
        </button>
      </div>
    </article>
  );
}
