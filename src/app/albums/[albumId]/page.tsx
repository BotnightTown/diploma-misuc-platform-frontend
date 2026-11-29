"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import { getApiErrorMessage } from "@/lib/api/errors";
import { useActiveRoomQueue } from "@/hooks/useActiveRoomQueue";
import { usePlayer } from "@/context/PlayerContext";
import { Pause, Play } from "lucide-react";
import type { Track } from "@/types/library";
import { formatDuration } from "@/lib/formatDuration";

interface AlbumDetails {
  id: number;
  title: string;
  cover_url: string | null;
  release_year: number;
  type: string;
  artists: { id: number; name: string };
}

interface AlbumTrack {
  id: number;
  album_id: number;
  artist_id: number;
  title: string;
  duration_seconds: number;
  genre: string;
  audio_url: string;
}

export default function AlbumPage() {
  const { albumId: rawId } = useParams<{ albumId: string }>();
  const albumId = Number(rawId);
  const isValidAlbumId = Number.isInteger(albumId) && albumId > 0;
  const [album, setAlbum] = useState<AlbumDetails | null>(null);
  const [tracks, setTracks] = useState<AlbumTrack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { activeRoomId, addToQueue } = useActiveRoomQueue();
  const { currentTrack, isActive, isPlaying, play, togglePlay } = usePlayer();

  const playTrack = (track: AlbumTrack) => {
    if (!album) return;
    if (currentTrack?.id === track.id && isActive) {
      togglePlay();
      return;
    }

    const playableTrack: Track = {
      id: track.id,
      title: track.title,
      artist: album.artists.name,
      duration_seconds: track.duration_seconds,
      cover_url: album.cover_url,
      audio_url: track.audio_url,
      genre: track.genre,
      bpm: 0,
    };
    play(playableTrack);
  };

  useEffect(() => {
    if (!isValidAlbumId) return;
    let active = true;
    Promise.all([
      apiClient.get<{ data: AlbumDetails }>(`/api/albums/${albumId}`),
      apiClient.get<{ data: AlbumTrack[] }>(`/api/albums/${albumId}/tracks?limit=100`),
    ])
      .then(([albumResponse, tracksResponse]) => {
        if (!active) return;
        setAlbum(albumResponse.data.data);
        setTracks(tracksResponse.data.data);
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
  }, [albumId, isValidAlbumId]);

  if (!isValidAlbumId)
    return (
      <p
        className="p-8 text-red-400"
        role="alert"
      >
        Invalid album.
      </p>
    );
  if (loading)
    return (
      <p
        className="p-8 text-muted-foreground"
        role="status"
      >
        Loading album…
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
  if (!album) return <p className="p-8 text-muted-foreground">Album not found.</p>;

  return (
    <main className="mx-auto max-w-4xl px-6 py-10 pb-32">
      <header className="mb-8 flex items-end gap-6">
        {album.cover_url && (
          <img
            src={album.cover_url}
            alt=""
            className="h-40 w-40 rounded-2xl object-cover"
          />
        )}
        <div>
          <p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">
            {album.type}
          </p>
          <h1 className="text-3xl font-bold text-white">{album.title}</h1>
          <p className="mt-2 text-muted-foreground">
            {album.artists.name} · {album.release_year}
          </p>
        </div>
      </header>
      <div className="divide-y divide-white/10">
        {tracks.map((track, index) => (
          <div
            key={track.id}
            className="flex items-center gap-4 py-3"
          >
            <span className="w-6 text-right text-sm text-muted-foreground">{index + 1}</span>
            <Link
              href={`/track/${track.id}`}
              className="min-w-0 flex-1 truncate text-sm font-medium text-white hover:underline"
            >
              {track.title}
            </Link>
            <span className="text-xs text-muted-foreground">{track.genre}</span>
            <span className="text-xs tabular-nums text-muted-foreground">
              {formatDuration(track.duration_seconds)}
            </span>
            <button
              type="button"
              onClick={() => playTrack(track)}
              aria-label={
                currentTrack?.id === track.id && isActive && isPlaying
                  ? `Pause ${track.title}`
                  : `Play ${track.title}`
              }
              title={
                currentTrack?.id === track.id && isActive && isPlaying
                  ? "Pause track"
                  : "Play track"
              }
              className="cursor-pointer rounded-lg p-2 text-white transition-colors hover:bg-white/10"
            >
              {currentTrack?.id === track.id && isActive && isPlaying ? (
                <Pause size={15} />
              ) : (
                <Play size={15} />
              )}
            </button>
            <button
              type="button"
              onClick={() => addToQueue(track.id)}
              disabled={!activeRoomId}
              title={activeRoomId ? "Add to active room queue" : "Join a room first"}
              className="cursor-pointer rounded-lg px-2 py-1 text-xs text-accent disabled:cursor-not-allowed disabled:opacity-40"
            >
              Add to queue
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
