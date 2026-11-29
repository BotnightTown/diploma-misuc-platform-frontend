"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { apiClient } from "@/lib/api/client";
import { useAuthContext } from "@/context/AuthContext";
import { useActiveRoomQueue } from "@/hooks/useActiveRoomQueue";
import { getApiErrorMessage } from "@/lib/api/errors";
import { formatDuration } from "@/lib/formatDuration";

interface PlaylistDetails {
  id: number;
  user_id: number;
  title: string;
  description: string;
  cover_url: string | null;
  is_public: boolean;
}

interface PlaylistTrack {
  id: number;
  title: string;
  duration_seconds: number;
  genre: string;
}

export default function PlaylistPage() {
  const { playlistId: rawId } = useParams<{ playlistId: string }>();
  const playlistId = Number(rawId);
  const isValidPlaylistId = Number.isInteger(playlistId) && playlistId > 0;
  const { user, isLoading: authLoading } = useAuthContext();
  const [playlist, setPlaylist] = useState<PlaylistDetails | null>(null);
  const [tracks, setTracks] = useState<PlaylistTrack[]>([]);
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [savingFollow, setSavingFollow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { activeRoomId, addToQueue } = useActiveRoomQueue();

  useEffect(() => {
    if (authLoading) return;
    if (!isValidPlaylistId) return;

    let active = true;
    Promise.all([
      apiClient.get<{ data: PlaylistDetails }>(`/api/playlists/${playlistId}`),
      apiClient.get<{ data: PlaylistTrack[] }>(`/api/playlists/${playlistId}/tracks?limit=100`),
      user
        ? apiClient.get<{ data: { playlists: PlaylistDetails[] } }>(
            "/api/me/followed-playlists?limit=100",
          )
        : Promise.resolve(null),
    ])
      .then(([playlistResponse, tracksResponse, followedResponse]) => {
        if (!active) return;
        const playlistData = playlistResponse.data.data;
        setPlaylist(playlistData);
        setTracks(tracksResponse.data.data);
        if (followedResponse) {
          const followed = followedResponse.data.data.playlists ?? [];
          setIsFollowing(followed.some((item) => item.id === playlistId));
        }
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
  }, [authLoading, isValidPlaylistId, playlistId, user]);

  const toggleFollow = async () => {
    if (!user || savingFollow) return;
    setSavingFollow(true);
    setError(null);
    try {
      if (isFollowing) {
        await apiClient.delete(`/api/playlists/${playlistId}/follow`);
        setIsFollowing(false);
      } else {
        await apiClient.post(`/api/playlists/${playlistId}/follow`);
        setIsFollowing(true);
      }
    } catch (cause: unknown) {
      setError(getApiErrorMessage(cause));
    } finally {
      setSavingFollow(false);
    }
  };

  if (!isValidPlaylistId)
    return (
      <p
        className="p-8 text-red-400"
        role="alert"
      >
        Invalid playlist.
      </p>
    );
  if (loading || authLoading)
    return (
      <p
        className="p-8 text-muted-foreground"
        role="status"
      >
        Loading playlist…
      </p>
    );
  if (error && !playlist)
    return (
      <p
        className="p-8 text-red-400"
        role="alert"
      >
        {error}
      </p>
    );
  if (!playlist) return <p className="p-8 text-muted-foreground">Playlist not found.</p>;

  return (
    <main className="mx-auto max-w-4xl px-6 py-10 pb-32">
      <header className="mb-8 flex items-end gap-6">
        {playlist.cover_url && (
          <img
            src={playlist.cover_url}
            alt=""
            className="h-40 w-40 rounded-2xl object-cover"
          />
        )}
        <div className="min-w-0 flex-1">
          <p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">
            {playlist.is_public ? "Public playlist" : "Private playlist"}
          </p>
          <h1 className="text-3xl font-bold text-white">{playlist.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{playlist.description}</p>
        </div>
        {user && user.id !== playlist.user_id && (
          <button
            type="button"
            onClick={() => void toggleFollow()}
            disabled={savingFollow}
            className="rounded-xl px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
            style={{ background: "var(--primary)" }}
          >
            {savingFollow ? "Saving…" : isFollowing ? "Unfollow" : "Follow"}
          </button>
        )}
      </header>
      {error && (
        <p
          className="mb-4 text-sm text-red-400"
          role="alert"
        >
          {error}
        </p>
      )}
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
              onClick={() => addToQueue(track.id)}
              disabled={!activeRoomId}
              title={activeRoomId ? "Add to active room queue" : "Join a room first"}
              className="rounded-lg px-2 py-1 text-xs text-accent disabled:opacity-40"
            >
              Add to queue
            </button>
          </div>
        ))}
        {tracks.length === 0 && (
          <p className="py-5 text-sm text-muted-foreground">This playlist is empty.</p>
        )}
      </div>
    </main>
  );
}
