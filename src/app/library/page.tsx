"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, Plus, Clock, X } from "lucide-react";
import AlbumCard from "@/components/Pages/Library/AlbumCard";
import PlaylistCard from "@/components/Pages/Library/PlaylistCard";
import SongRow from "@/components/Pages/Library/SongRow";
import CreatePlaylistModal from "@/components/Pages/Library/CreatePlaylistModal";
import type { Album, PlaylistSummary, Track } from "@/types/library";
import { getAccessToken } from "@/lib/api/client";
import { useAuthContext } from "@/context/AuthContext";
import { getApiErrorMessage } from "@/lib/api/errors";

type SearchTab = "all" | "songs" | "albums" | "playlists";

const RECENT_SEARCHES_KEY = "kavyarka:recent_searches";
const MAX_RECENT = 8;

interface SearchResults {
  tracks: Track[];
  albums: Album[];
  playlists: PlaylistSummary[];
}

function mapPlaylist(playlist: Record<string, unknown>): PlaylistSummary {
  const count = playlist._count as Record<string, unknown> | undefined;
  return {
    id: Number(playlist.id),
    userId: Number(playlist.user_id),
    title: String(playlist.title),
    description: String(playlist.description ?? ""),
    cover_url: typeof playlist.cover_url === "string" ? playlist.cover_url : null,
    is_public: Boolean(playlist.is_public),
    trackCount: Number(count?.playlist_tracks ?? 0),
  };
}

export default function LibraryPage() {
  const accessToken = getAccessToken();
  const { user } = useAuthContext();
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<SearchTab>("all");
  const [results, setResults] = useState<SearchResults | null>(null);
  const [searching, setSearching] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  const [myPlaylists, setMyPlaylists] = useState<PlaylistSummary[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [libraryError, setLibraryError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(RECENT_SEARCHES_KEY) ?? "[]");
      if (Array.isArray(stored) && stored.every((value) => typeof value === "string")) {
        queueMicrotask(() => setRecentSearches(stored));
      }
    } catch (cause: unknown) {
      console.error("Could not load recent searches:", cause);
    }
  }, []);

  useEffect(() => {
    if (!user) return;
    // GET /users/:userId/playlists — власні плейлисти (потрібен свій userId з AuthContext)
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/users/${user.id}/playlists?limit=100`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
      .then((r) => r.json())
      .then((json) => setMyPlaylists(json.data.map(mapPlaylist)))
      .catch((cause: unknown) => setLibraryError(getApiErrorMessage(cause)));
  }, [user]);

  const runSearch = async (q: string) => {
    if (!q.trim()) {
      setResults(null);
      return;
    }
    setSearching(true);
    try {
      // окремі запити до /tracks, /albums, /playlists з ?search= — під ваш реальний query-параметр
      const base = process.env.NEXT_PUBLIC_API_URL;
      const [tracksRes, albumsRes, playlistsRes] = await Promise.all([
        fetch(`${base}/api/tracks?limit=100`),
        fetch(`${base}/api/albums?limit=100`),
        fetch(`${base}/api/playlists?limit=100`),
      ]);
      const [tracks, albums, playlists] = await Promise.all([
        tracksRes.json(),
        albumsRes.json(),
        playlistsRes.json(),
      ]);
      const term = q.trim().toLocaleLowerCase();
      const includesTerm = (values: unknown[]) =>
        values.some((value) => typeof value === "string" && value.toLocaleLowerCase().includes(term));
      const mappedTracks: Track[] = (tracks.data ?? [])
        .filter((track: Record<string, unknown>) => {
          const artist = track.artists as Record<string, unknown> | undefined;
          const album = track.albums as Record<string, unknown> | undefined;
          return includesTerm([track.title, artist?.name, album?.title]);
        })
        .map((track: Record<string, unknown>) => {
          const artist = track.artists as Record<string, unknown> | undefined;
          const album = track.albums as Record<string, unknown> | undefined;
          return {
            id: Number(track.id),
            title: String(track.title),
            artist: String(artist?.name ?? ""),
            duration_seconds: Number(track.duration_seconds),
            cover_url: typeof album?.cover_url === "string" ? album.cover_url : null,
            audio_url: String(track.audio_url ?? ""),
            genre: String(track.genre ?? ""),
            bpm: Number(track.bpm ?? 0),
          };
        });
      const mappedAlbums: Album[] = (albums.data ?? [])
        .filter((album: Record<string, unknown>) => {
          const artist = album.artists as Record<string, unknown> | undefined;
          return includesTerm([album.title, artist?.name]);
        })
        .map((album: Record<string, unknown>) => {
          const artist = album.artists as Record<string, unknown> | undefined;
          return {
            id: Number(album.id),
            title: String(album.title),
            artist: String(artist?.name ?? ""),
            cover_url: typeof album.cover_url === "string" ? album.cover_url : null,
            release_year: Number(album.release_year),
            type: String(album.type),
          };
        });
      const mappedPlaylists: PlaylistSummary[] = (playlists.data ?? [])
        .filter((playlist: Record<string, unknown>) => includesTerm([playlist.title]))
        .map((playlist: Record<string, unknown>) => ({
          id: Number(playlist.id),
          userId: Number(playlist.user_id),
          title: String(playlist.title),
          description: String(playlist.description ?? ""),
          cover_url: typeof playlist.cover_url === "string" ? playlist.cover_url : null,
          is_public: Boolean(playlist.is_public),
          trackCount: Number(
            (playlist._count as Record<string, unknown> | undefined)?.playlist_tracks ?? 0,
          ),
        }));
      setResults({ tracks: mappedTracks, albums: mappedAlbums, playlists: mappedPlaylists });
    } catch (cause: unknown) {
      setResults({ tracks: [], albums: [], playlists: [] });
      setLibraryError(getApiErrorMessage(cause));
    } finally {
      setSearching(false);
    }
  };

  // дебаунс пошуку
  useEffect(() => {
    const timeout = setTimeout(() => runSearch(query), 350);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const commitRecentSearch = (q: string) => {
    if (!q.trim()) return;
    setRecentSearches((prev) => {
      const next = [q, ...prev.filter((s) => s !== q)].slice(0, MAX_RECENT);
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
      return next;
    });
  };

  const removeRecentSearch = (q: string) => {
    setRecentSearches((prev) => {
      const next = prev.filter((s) => s !== q);
      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(next));
      return next;
    });
  };

  const handleCreatePlaylist = async (data: {
    title: string;
    description: string;
    is_public: boolean;
  }) => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/playlists`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${accessToken}` },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    setMyPlaylists((prev) => [mapPlaylist(json.data), ...prev]);
  };

  const isSearchMode = query.trim()?.length > 0;

  const visibleTracks = useMemo(
    () => (results && (activeTab === "all" || activeTab === "songs") ? results.tracks : []),
    [results, activeTab],
  );
  const visibleAlbums = useMemo(
    () => (results && (activeTab === "all" || activeTab === "albums") ? results.albums : []),
    [results, activeTab],
  );
  const visiblePlaylists = useMemo(
    () => (results && (activeTab === "all" || activeTab === "playlists") ? results.playlists : []),
    [results, activeTab],
  );

  return (
    <div className="px-5 py-8 pb-32 sm:px-8">
      <div className="mb-6">
        <h1
          className="text-3xl font-extrabold text-white mb-1"
          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
        >
          Your Library
        </h1>
        <p
          className="text-sm"
          style={{ color: "var(--muted-foreground)" }}
        >
          Find songs, albums, playlists — or dive into your own
        </p>
      </div>

      {/* Пошук */}
      {libraryError && <p className="mb-4 text-sm text-red-400" role="alert">{libraryError}</p>}
      <div className="relative mb-4">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2"
          style={{ color: "var(--muted-foreground)" }}
        />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && commitRecentSearch(query)}
          onBlur={() => commitRecentSearch(query)}
          placeholder="What do you want to listen to?"
          className="w-full pl-10 pr-4 py-3 rounded-xl text-sm text-white outline-none"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        />
      </div>

      {isSearchMode && (
        <div className="flex gap-2 mb-6">
          {(["all", "songs", "albums", "playlists"] as SearchTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition-all cursor-pointer"
              style={
                activeTab === tab
                  ? { background: "var(--primary)", color: "#fff" }
                  : {
                      background: "var(--card)",
                      color: "var(--muted-foreground)",
                      border: "1px solid var(--border)",
                    }
              }
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      {isSearchMode ? (
        <div className="flex flex-col gap-8">
          {searching && (
            <p
              className="text-sm"
              style={{ color: "var(--muted-foreground)" }}
            >
              Searching…
            </p>
          )}

          {!searching && visibleAlbums?.length > 0 && (
            <section>
              <h2
                className="text-sm font-bold text-white mb-3"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                Albums
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {visibleAlbums.map((album) => (
                  <AlbumCard
                    key={album.id}
                    album={album}
                  />
                ))}
              </div>
            </section>
          )}

          {!searching && visiblePlaylists?.length > 0 && (
            <section>
              <h2
                className="text-sm font-bold text-white mb-3"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                Playlists
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {visiblePlaylists.map((playlist) => (
                  <PlaylistCard
                    key={playlist.id}
                    playlist={playlist}
                  />
                ))}
              </div>
            </section>
          )}

          {!searching && visibleTracks?.length > 0 && (
            <section>
              <h2
                className="text-sm font-bold text-white mb-3"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                Songs
              </h2>
              <div className="flex flex-col gap-1">
                {visibleTracks.map((track) => (
                  <SongRow
                    key={track.id}
                    track={track}
                  />
                ))}
              </div>
            </section>
          )}

          {!searching &&
            visibleAlbums.length === 0 &&
            visiblePlaylists?.length === 0 &&
            visibleTracks?.length === 0 && (
              <p
                className="text-sm"
                style={{ color: "var(--muted-foreground)" }}
              >
                No results for &quot;{query}&quot;
              </p>
            )}
        </div>
      ) : (
        <div className="flex flex-col gap-10">
          {/* Власні плейлисти */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-sm font-bold text-white"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                Your Playlists
              </h2>
              <button
                onClick={() => setModalOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white transition-all hover:opacity-90 cursor-pointer"
                style={{ background: "var(--primary)" }}
              >
                <Plus size={12} /> Create
              </button>
            </div>

            {myPlaylists?.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {myPlaylists.map((playlist) => (
                  <PlaylistCard
                    key={playlist.id}
                    playlist={playlist}
                  />
                ))}
              </div>
            ) : (
              <div
                className="flex flex-col items-center gap-3 py-12 rounded-2xl"
                style={{ background: "var(--card)", border: "1px solid var(--border)" }}
              >
                <p
                  className="text-sm"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  You haven&apos;t created any playlists yet
                </p>
                <button
                  onClick={() => setModalOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white cursor-pointer"
                  style={{ background: "var(--primary)" }}
                >
                  <Plus size={14} /> Create your first playlist
                </button>
              </div>
            )}
          </section>

          {/* Нещодавно шукане */}
          {recentSearches?.length > 0 && (
            <section>
              <h2
                className="text-sm font-bold text-white mb-4 flex items-center gap-2"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                <Clock
                  size={14}
                  style={{ color: "var(--muted-foreground)" }}
                />
                Recent Searches
              </h2>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((search) => (
                  <button
                    key={search}
                    onClick={() => setQuery(search)}
                    className="group flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer"
                    style={{
                      background: "var(--card)",
                      color: "white",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {search}
                    <span
                      onClick={(e) => {
                        e.stopPropagation();
                        removeRecentSearch(search);
                      }}
                      className="p-0.5 rounded-full opacity-0 group-hover:opacity-100 hover:bg-white/10"
                    >
                      <X
                        size={11}
                        style={{ color: "var(--muted-foreground)" }}
                      />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      <CreatePlaylistModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onCreate={handleCreatePlaylist}
      />
    </div>
  );
}
