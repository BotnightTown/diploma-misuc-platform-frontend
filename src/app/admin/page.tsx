"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useAuthContext } from "@/context/AuthContext";
import { apiClient } from "@/lib/api/client";
import { getApiErrorMessage } from "@/lib/api/errors";
import { formatDuration } from "@/lib/formatDuration";

type AdminSection = "tracks" | "albums" | "artists" | "genres";

interface Genre {
  id: number;
  name: string;
  slug: string;
  description: string;
  created_at: string;
}

interface Artist {
  id: number;
  name: string;
  bio: string | null;
  avatar_url: string;
  country: string | null;
}

interface Album {
  id: number;
  artist_id: number;
  title: string;
  cover_url: string;
  release_year: number;
  type: "single" | "album" | "ep";
  artists: Artist;
}

interface Track {
  id: number;
  album_id: number;
  artist_id: number;
  genre_id: number;
  title: string;
  duration_seconds: number;
  genre: string;
  bpm: number;
  audio_url: string;
  artists: Artist;
  albums: Pick<Album, "id" | "title">;
}

interface PageMeta {
  page: number;
  limit: number;
  total: number;
  totalPages?: number;
}

interface PageResponse<T> {
  data: T[];
  meta?: PageMeta;
}

const fieldClass =
  "mt-1 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-(--primary)";
const selectClass = `${fieldClass} cursor-pointer`;
const buttonClass =
  "rounded-xl bg-(--primary) px-4 py-2.5 text-sm font-semibold text-black transition hover:opacity-90 cursor-pointer disabled:opacity-50";
const countryNames = new Intl.DisplayNames(["en"], { type: "region" });

function getCountryName(countryCode: string) {
  return countryNames.of(countryCode) ?? countryCode;
}

interface SearchableOption {
  value: string;
  label: string;
}

function SearchablePicker({
  name,
  options,
  initialValue = "",
  placeholder,
  emptyOptionLabel,
  required = false,
  onValueChange,
}: {
  name: string;
  options: SearchableOption[];
  initialValue?: string;
  placeholder: string;
  emptyOptionLabel?: string;
  required?: boolean;
  onValueChange?: (value: string) => void;
}) {
  const pickerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const selectedOption = options.find((option) => option.value === initialValue);
  const [selectedValue, setSelectedValue] = useState(initialValue);
  const [search, setSearch] = useState(selectedOption?.label ?? "");
  const [isOpen, setIsOpen] = useState(false);
  const filteredOptions = options
    .filter((option) =>
      option.label.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()),
    )
    .toSorted((left, right) => left.label.localeCompare(right.label));

  useEffect(() => {
    if (!isOpen) return;

    function closeOnOutsidePointer(event: PointerEvent) {
      if (event.target instanceof Node && !pickerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [isOpen]);

  function chooseOption(value: string) {
    const option = options.find((item) => item.value === value);
    setSelectedValue(value);
    setSearch(option?.label ?? "");
    setIsOpen(false);
    onValueChange?.(value);
    inputRef.current?.setCustomValidity("");
  }

  return (
    <div
      ref={pickerRef}
      className="relative mt-1"
      onBlur={(event) => {
        if (
          !(event.relatedTarget instanceof Node) ||
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setIsOpen(false);
        }
      }}
    >
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={isOpen}
        aria-controls={`${name}-options`}
        autoComplete="off"
        placeholder={placeholder}
        required={required}
        value={search}
        className={`${fieldClass} cursor-text`}
        onFocus={() => setIsOpen(true)}
        onChange={(event) => {
          setSearch(event.target.value);
          setSelectedValue("");
          onValueChange?.("");
          event.currentTarget.setCustomValidity(
            required && event.target.value ? "Select an option from the list." : "",
          );
          setIsOpen(true);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") setIsOpen(false);
          if (event.key === "Enter" && isOpen && filteredOptions[0]) {
            event.preventDefault();
            chooseOption(filteredOptions[0].value);
          }
        }}
      />
      <input
        type="hidden"
        name={name}
        value={selectedValue}
      />
      {isOpen && (
        <div
          id={`${name}-options`}
          role="listbox"
          className="absolute z-20 mt-1 max-h-60 w-full overflow-y-auto rounded-xl border border-white/15 bg-slate-950 p-1 text-sm text-white shadow-xl"
        >
          {emptyOptionLabel && (
            <button
              type="button"
              role="option"
              aria-selected={!selectedValue}
              className="w-full rounded-lg px-3 py-2 text-left text-slate-200 hover:bg-white/10 hover:text-white cursor-pointer"
              onClick={() => chooseOption("")}
            >
              {emptyOptionLabel}
            </button>
          )}
          {filteredOptions.length ? (
            filteredOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={selectedValue === option.value}
                className="w-full rounded-lg px-3 py-2 text-left text-white hover:bg-white/10 cursor-pointer"
                onClick={() => chooseOption(option.value)}
              >
                {option.label}
              </button>
            ))
          ) : (
            <p className="px-3 py-2 text-slate-400">No results found.</p>
          )}
        </div>
      )}
    </div>
  );
}

async function fetchAllPages<T>(path: string): Promise<T[]> {
  const result: T[] = [];
  let page = 1;
  let totalPages = 1;

  do {
    const response = await apiClient.get<PageResponse<T>>(`${path}?page=${page}&limit=100`);
    result.push(...response.data.data);

    const meta = response.data.meta;
    totalPages = meta?.totalPages ?? (meta ? Math.ceil(meta.total / meta.limit) : 1);
    page += 1;
  } while (page <= totalPages);

  return result;
}

export default function AdminPage() {
  const { user, isLoading: authLoading } = useAuthContext();
  const isAdmin = user?.role === "admin";
  const [section, setSection] = useState<AdminSection>("tracks");
  const [tracks, setTracks] = useState<Track[]>([]);
  const [albums, setAlbums] = useState<Album[]>([]);
  const [artists, setArtists] = useState<Artist[]>([]);
  const [countryCodes, setCountryCodes] = useState<string[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [editingTrack, setEditingTrack] = useState<Track | null>(null);
  const [editingAlbum, setEditingAlbum] = useState<Album | null>(null);
  const [editingArtist, setEditingArtist] = useState<Artist | null>(null);
  const [editingGenre, setEditingGenre] = useState<Genre | null>(null);
  const [newTrackArtistId, setNewTrackArtistId] = useState("");

  const loadCatalog = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [nextTracks, nextAlbums, nextArtists, genreResponse, countryResponse] =
        await Promise.all([
          fetchAllPages<Track>("/api/tracks"),
          fetchAllPages<Album>("/api/albums"),
          fetchAllPages<Artist>("/api/artists"),
          apiClient.get<{ data: Genre[] }>("/api/genres"),
          apiClient.get<{ data: string[] }>("/api/artists/countries"),
        ]);
      setTracks(nextTracks);
      setAlbums(nextAlbums);
      setArtists(nextArtists);
      setGenres(genreResponse.data.data);
      setCountryCodes(countryResponse.data.data);
    } catch (cause) {
      setError(getApiErrorMessage(cause));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isAdmin) return;
    let active = true;
    Promise.resolve().then(() => {
      if (active) void loadCatalog();
    });
    return () => {
      active = false;
    };
  }, [isAdmin, loadCatalog]);

  async function submitTrack(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const audio = values.get("track");
    values.delete("track");

    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      if (editingTrack) {
        if (audio instanceof File && audio.size > 0) {
          values.append("track", audio);
        }
        await apiClient.patch(`/api/tracks/${editingTrack.id}`, values);
        setNotice("Track updated.");
      } else {
        if (!(audio instanceof File) || audio.size === 0) {
          throw new Error("Add an audio file for the track.");
        }
        values.append("track", audio);
        await apiClient.post("/api/tracks", values);
        setNotice("Track added.");
      }
      form.reset();
      setNewTrackArtistId("");
      setEditingTrack(null);
      await loadCatalog();
    } catch (cause) {
      setError(getApiErrorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  async function submitAlbum(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const cover = values.get("cover");
    if (cover instanceof File && cover.size === 0) values.delete("cover");

    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      if (editingAlbum) {
        values.delete("artist_id");
        await apiClient.patch(`/api/albums/${editingAlbum.id}`, values);
        setNotice("Album updated.");
      } else {
        await apiClient.post("/api/albums", values);
        setNotice("Album added.");
      }
      form.reset();
      setEditingAlbum(null);
      await loadCatalog();
    } catch (cause) {
      setError(getApiErrorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  async function submitArtist(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const avatar = values.get("avatar");
    if (avatar instanceof File && avatar.size === 0) values.delete("avatar");

    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      if (editingArtist) {
        await apiClient.patch(`/api/artists/${editingArtist.id}`, values);
        setNotice("Artist updated.");
      } else {
        await apiClient.post("/api/artists", values);
        setNotice("Artist added.");
      }
      form.reset();
      setEditingArtist(null);
      await loadCatalog();
    } catch (cause) {
      setError(getApiErrorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  async function submitGenre(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const data = {
      name: String(values.get("name") ?? "").trim(),
      slug: String(values.get("slug") ?? "").trim(),
      description: String(values.get("description") ?? "").trim(),
    };

    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      if (editingGenre) {
        await apiClient.patch(`/api/genres/${editingGenre.id}`, data);
        setNotice("Genre updated.");
      } else {
        await apiClient.post("/api/genres", data);
        setNotice("Genre added.");
      }
      setEditingGenre(null);
      await loadCatalog();
    } catch (cause) {
      setError(getApiErrorMessage(cause));
    } finally {
      setSaving(false);
    }
  }

  async function deleteGenre(genre: Genre) {
    if (!window.confirm(`Delete the genre "${genre.name}"? This action cannot be undone.`)) return;

    setError(null);
    setNotice(null);
    try {
      await apiClient.delete(`/api/genres/${genre.id}`);
      if (editingGenre?.id === genre.id) setEditingGenre(null);
      setNotice("Genre deleted.");
      await loadCatalog();
    } catch (cause) {
      setError(getApiErrorMessage(cause));
    }
  }

  async function deleteItem(kind: AdminSection, id: number, title: string) {
    if (!window.confirm(`Delete "${title}"? This action cannot be undone.`)) return;

    setError(null);
    setNotice(null);
    try {
      await apiClient.delete(`/api/${kind}/${id}`);
      if (kind === "tracks" && editingTrack?.id === id) setEditingTrack(null);
      if (kind === "artists") setNewTrackArtistId("");
      if (kind === "albums" && editingAlbum?.id === id) setEditingAlbum(null);
      if (kind === "artists" && editingArtist?.id === id) setEditingArtist(null);
      setNotice(
        kind === "tracks"
          ? "Track deleted."
          : kind === "albums"
            ? "Album deleted."
            : kind === "artists"
              ? "Artist deleted."
              : "Genre deleted.",
      );
      await loadCatalog();
    } catch (cause) {
      setError(getApiErrorMessage(cause));
    }
  }

  if (authLoading) {
    return (
      <p
        className="p-8 text-sm text-muted-foreground"
        role="status"
      >
        Checking access…
      </p>
    );
  }

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16">
        <h1 className="text-2xl font-bold text-white">Access denied</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This page is available to administrators only.
        </p>
        <Link
          href="/"
          className="mt-5 inline-block text-sm text-(--primary) hover:underline"
        >
          Go home
        </Link>
      </main>
    );
  }

  return (
    <main className="h-full overflow-y-auto px-5 py-8 pb-32 md:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--primary)">
            Administration
          </p>
          <h1 className="mt-2 text-3xl font-bold text-white">Music Library</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Manage artists, albums, tracks, and genres in the catalog.
          </p>
        </header>

        <div className="mb-6 flex gap-2 border-b border-white/10">
          {(["tracks", "albums", "artists", "genres"] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setSection(value);
                setError(null);
                setNotice(null);
              }}
              className={`border-b-2 px-4 py-3 text-sm font-semibold transition cursor-pointer ${
                section === value
                  ? "border-(--primary) text-white"
                  : "border-transparent text-muted-foreground hover:text-white"
              }`}
            >
              {value === "tracks"
                ? `Tracks (${tracks.length})`
                : value === "albums"
                  ? `Albums (${albums.length})`
                  : value === "artists"
                    ? `Artists (${artists.length})`
                    : `Genres (${genres.length})`}
            </button>
          ))}
        </div>

        {error && (
          <p
            className="mb-4 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm text-red-300"
            role="alert"
          >
            {error}
          </p>
        )}
        {notice && (
          <p
            className="mb-4 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-3 text-sm text-emerald-300"
            role="status"
          >
            {notice}
          </p>
        )}

        {section === "tracks" ? (
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
            <section className="min-w-0 rounded-2xl border border-white/10 bg-(--card) p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">Tracks</h2>
                <button
                  type="button"
                  className="text-sm text-(--primary) hover:underline cursor-pointer"
                  onClick={() => {
                    setNewTrackArtistId("");
                    setEditingTrack(null);
                  }}
                >
                  New track
                </button>
              </div>
              {loading ? (
                <p
                  className="py-8 text-center text-sm text-muted-foreground"
                  role="status"
                >
                  Loading…
                </p>
              ) : tracks.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">No tracks yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <thead className="text-xs uppercase text-muted-foreground">
                      <tr>
                        <th className="pb-3 pr-4">Title</th>
                        <th className="pb-3 pr-4">Artist</th>
                        <th className="pb-3 pr-4">Genre</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {tracks.map((track) => (
                        <tr key={track.id}>
                          <td className="py-3 pr-4">
                            <p className="font-medium text-white">{track.title}</p>
                            <p className="mt-1 text-xs text-muted-foreground">
                              {track.albums?.title ?? "Album"} ·{" "}
                              {formatDuration(track.duration_seconds)}
                            </p>
                          </td>
                          <td className="py-3 pr-4 text-muted-foreground">
                            {track.artists?.name ?? "—"}
                          </td>
                          <td className="py-3 pr-4 text-muted-foreground">{track.genre}</td>
                          <td className="py-3 text-right whitespace-nowrap">
                            <button
                              type="button"
                              className="mr-3 text-(--primary) hover:underline cursor-pointer"
                              onClick={() => {
                                setNewTrackArtistId("");
                                setEditingTrack(track);
                                setError(null);
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="text-red-300 hover:underline cursor-pointer"
                              onClick={() => void deleteItem("tracks", track.id, track.title)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <form
              key={editingTrack?.id ?? "new-track"}
              onSubmit={submitTrack}
              className="h-fit space-y-4 rounded-2xl border border-white/10 bg-(--card) p-5"
            >
              <div>
                <h2 className="text-lg font-semibold text-white">
                  {editingTrack ? "Edit track" : "New track"}
                </h2>
                {editingTrack && (
                  <p className="mt-1 text-xs text-muted-foreground">
                    Album and artist cannot be changed through this API.
                  </p>
                )}
              </div>
              <label className="block text-sm text-muted-foreground">
                Title
                <input
                  name="title"
                  required
                  defaultValue={editingTrack?.title}
                  className={fieldClass}
                />
              </label>
              {!editingTrack && (
                <>
                  <label className="block text-sm text-muted-foreground">
                    Artist
                    <SearchablePicker
                      name="artist_id"
                      options={artists.map((artist) => ({
                        value: String(artist.id),
                        label: artist.name,
                      }))}
                      required
                      placeholder="Search artists…"
                      onValueChange={setNewTrackArtistId}
                    />
                  </label>
                  <label className="block text-sm text-muted-foreground">
                    Album
                    <SearchablePicker
                      name="album_id"
                      options={albums
                        .filter((album) => String(album.artist_id) === newTrackArtistId)
                        .map((album) => ({
                          value: String(album.id),
                          label: album.title,
                        }))}
                      required
                      placeholder="Search albums…"
                      key={newTrackArtistId}
                    />
                  </label>
                </>
              )}
              <label className="block text-sm text-muted-foreground">
                Genre
                <SearchablePicker
                  name="genre_id"
                  options={genres.map((genre) => ({
                    value: String(genre.id),
                    label: genre.name,
                  }))}
                  required
                  initialValue={editingTrack?.genre_id ? String(editingTrack.genre_id) : ""}
                  placeholder="Search genres…"
                />
              </label>
              <label className="block text-sm text-muted-foreground">
                BPM
                <input
                  name="bpm"
                  type="number"
                  min="1"
                  required
                  defaultValue={editingTrack?.bpm}
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm text-muted-foreground">
                Audio file {editingTrack ? "(optional)" : "(duration is detected automatically)"}
                <input
                  name="track"
                  type="file"
                  accept="audio/*"
                  required={!editingTrack}
                  className={`${fieldClass} cursor-pointer file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-xs file:text-white`}
                />
              </label>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={saving || loading || genres.length === 0}
                  className={buttonClass}
                >
                  {saving ? "Saving…" : editingTrack ? "Save changes" : "Add track"}
                </button>
                {editingTrack && (
                  <button
                    type="button"
                    className="rounded-xl px-3 text-sm text-muted-foreground hover:text-white cursor-pointer"
                    onClick={() => {
                      setNewTrackArtistId("");
                      setEditingTrack(null);
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
              {genres.length === 0 && !loading && (
                <p className="text-xs text-amber-300">There are no genres available to select.</p>
              )}
            </form>
          </div>
        ) : section === "albums" ? (
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
            <section className="min-w-0 rounded-2xl border border-white/10 bg-(--card) p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">Albums</h2>
                <button
                  type="button"
                  className="text-sm text-(--primary) hover:underline cursor-pointer"
                  onClick={() => setEditingAlbum(null)}
                >
                  New album
                </button>
              </div>
              {loading ? (
                <p
                  className="py-8 text-center text-sm text-muted-foreground"
                  role="status"
                >
                  Loading…
                </p>
              ) : albums.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">No albums yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead className="text-xs uppercase text-muted-foreground">
                      <tr>
                        <th className="pb-3 pr-4">Album</th>
                        <th className="pb-3 pr-4">Artist</th>
                        <th className="pb-3 pr-4">Year / type</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {albums.map((album) => (
                        <tr key={album.id}>
                          <td className="py-3 pr-4 font-medium text-white">{album.title}</td>
                          <td className="py-3 pr-4 text-muted-foreground">
                            {album.artists?.name ?? "—"}
                          </td>
                          <td className="py-3 pr-4 text-muted-foreground">
                            {album.release_year} · {album.type}
                          </td>
                          <td className="py-3 text-right whitespace-nowrap">
                            <button
                              type="button"
                              className="mr-3 text-(--primary) hover:underline cursor-pointer"
                              onClick={() => {
                                setEditingAlbum(album);
                                setError(null);
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="text-red-300 hover:underline cursor-pointer"
                              onClick={() => void deleteItem("albums", album.id, album.title)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <form
              key={editingAlbum?.id ?? "new-album"}
              onSubmit={submitAlbum}
              className="h-fit space-y-4 rounded-2xl border border-white/10 bg-(--card) p-5"
            >
              <h2 className="text-lg font-semibold text-white">
                {editingAlbum ? "Edit album" : "New album"}
              </h2>
              {!editingAlbum && (
                <label className="block text-sm text-muted-foreground">
                  Artist
                  <SearchablePicker
                    name="artist_id"
                    options={artists.map((artist) => ({
                      value: String(artist.id),
                      label: artist.name,
                    }))}
                    required
                    placeholder="Search artists…"
                  />
                </label>
              )}
              <label className="block text-sm text-muted-foreground">
                Title
                <input
                  name="title"
                  required
                  defaultValue={editingAlbum?.title}
                  className={fieldClass}
                />
              </label>
              <div className="grid grid-cols-2 gap-3">
                <label className="block text-sm text-muted-foreground">
                  Release year
                  <input
                    name="release_year"
                    type="number"
                    min="1900"
                    max={new Date().getFullYear()}
                    required
                    defaultValue={editingAlbum?.release_year ?? new Date().getFullYear()}
                    className={fieldClass}
                  />
                </label>
                <label className="block text-sm text-muted-foreground">
                  Type
                  <select
                    name="type"
                    defaultValue={editingAlbum?.type ?? "single"}
                    className={selectClass}
                  >
                    <option
                      value="single"
                      className="cursor-pointer bg-(--card)"
                    >
                      Single
                    </option>
                    <option
                      value="ep"
                      className="cursor-pointer bg-(--card)"
                    >
                      EP
                    </option>
                    <option
                      value="album"
                      className="cursor-pointer bg-(--card)"
                    >
                      Album
                    </option>
                  </select>
                </label>
              </div>
              <label className="block text-sm text-muted-foreground">
                Cover art (optional)
                <input
                  name="cover"
                  type="file"
                  accept="image/*"
                  className={`${fieldClass} cursor-pointer file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-xs file:text-white`}
                />
              </label>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={saving || loading || (!editingAlbum && artists.length === 0)}
                  className={buttonClass}
                >
                  {saving ? "Saving…" : editingAlbum ? "Save changes" : "Add album"}
                </button>
                {editingAlbum && (
                  <button
                    type="button"
                    className="rounded-xl px-3 text-sm text-muted-foreground hover:text-white cursor-pointer"
                    onClick={() => setEditingAlbum(null)}
                  >
                    Cancel
                  </button>
                )}
              </div>
              {!editingAlbum && artists.length === 0 && !loading && (
                <p className="text-xs text-amber-300">Add an artist first.</p>
              )}
            </form>
          </div>
        ) : section === "artists" ? (
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
            <section className="min-w-0 rounded-2xl border border-white/10 bg-(--card) p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">Artists</h2>
                <button
                  type="button"
                  className="text-sm text-(--primary) hover:underline cursor-pointer"
                  onClick={() => setEditingArtist(null)}
                >
                  New artist
                </button>
              </div>
              {loading ? (
                <p
                  className="py-8 text-center text-sm text-muted-foreground"
                  role="status"
                >
                  Loading…
                </p>
              ) : artists.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">No artists yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[620px] text-left text-sm">
                    <thead className="text-xs uppercase text-muted-foreground">
                      <tr>
                        <th className="pb-3 pr-4">Artist</th>
                        <th className="pb-3 pr-4">Country</th>
                        <th className="pb-3 pr-4">Bio</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {artists.map((artist) => (
                        <tr key={artist.id}>
                          <td className="py-3 pr-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={artist.avatar_url || "/default_avatar.png"}
                                alt=""
                                className="h-10 w-10 rounded-full object-cover"
                              />
                              <span className="font-medium text-white">{artist.name}</span>
                            </div>
                          </td>
                          <td className="py-3 pr-4 text-muted-foreground">
                            {artist.country ? getCountryName(artist.country) : "—"}
                          </td>
                          <td className="max-w-56 truncate py-3 pr-4 text-muted-foreground">
                            {artist.bio || "—"}
                          </td>
                          <td className="py-3 text-right whitespace-nowrap">
                            <button
                              type="button"
                              className="mr-3 text-(--primary) hover:underline cursor-pointer"
                              onClick={() => {
                                setEditingArtist(artist);
                                setError(null);
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="text-red-300 hover:underline cursor-pointer"
                              onClick={() => void deleteItem("artists", artist.id, artist.name)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <form
              key={editingArtist?.id ?? "new-artist"}
              onSubmit={submitArtist}
              className="h-fit space-y-4 rounded-2xl border border-white/10 bg-(--card) p-5"
            >
              <h2 className="text-lg font-semibold text-white">
                {editingArtist ? "Edit artist" : "New artist"}
              </h2>
              <label className="block text-sm text-muted-foreground">
                Artist name
                <input
                  name="name"
                  required
                  defaultValue={editingArtist?.name}
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm text-muted-foreground">
                Country
                <SearchablePicker
                  name="country"
                  options={countryCodes.map((countryCode) => ({
                    value: countryCode,
                    label: getCountryName(countryCode),
                  }))}
                  initialValue={editingArtist?.country ?? ""}
                  placeholder="Search countries…"
                  emptyOptionLabel="No country"
                />
              </label>
              <label className="block text-sm text-muted-foreground">
                Biography
                <textarea
                  name="bio"
                  rows={4}
                  defaultValue={editingArtist?.bio ?? ""}
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm text-muted-foreground">
                Avatar (optional)
                <input
                  name="avatar"
                  type="file"
                  accept="image/*"
                  className={`${fieldClass} cursor-pointer file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-xs file:text-white`}
                />
              </label>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={saving || loading}
                  className={buttonClass}
                >
                  {saving ? "Saving…" : editingArtist ? "Save changes" : "Add artist"}
                </button>
                {editingArtist && (
                  <button
                    type="button"
                    className="rounded-xl px-3 text-sm text-muted-foreground hover:text-white cursor-pointer"
                    onClick={() => setEditingArtist(null)}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        ) : (
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
            <section className="min-w-0 rounded-2xl border border-white/10 bg-(--card) p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">All genres ({genres.length})</h2>
                <button
                  type="button"
                  className="cursor-pointer text-sm text-(--primary) hover:underline"
                  onClick={() => setEditingGenre(null)}
                >
                  New genre
                </button>
              </div>
              {loading ? (
                <p
                  className="py-8 text-center text-sm text-muted-foreground"
                  role="status"
                >
                  Loading…
                </p>
              ) : genres.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">No genres yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] text-left text-sm">
                    <thead className="text-xs uppercase text-muted-foreground">
                      <tr>
                        <th className="pb-3 pr-4">Name</th>
                        <th className="pb-3 pr-4">Slug</th>
                        <th className="pb-3 pr-4">Description</th>
                        <th className="pb-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {genres.map((genre) => (
                        <tr key={genre.id}>
                          <td className="py-3 pr-4 font-medium text-white">{genre.name}</td>
                          <td className="py-3 pr-4 font-mono text-xs text-muted-foreground">
                            {genre.slug}
                          </td>
                          <td className="max-w-64 truncate py-3 pr-4 text-muted-foreground">
                            {genre.description}
                          </td>
                          <td className="py-3 text-right whitespace-nowrap">
                            <button
                              type="button"
                              className="mr-3 cursor-pointer text-(--primary) hover:underline"
                              onClick={() => {
                                setEditingGenre(genre);
                                setError(null);
                              }}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="cursor-pointer text-red-300 hover:underline"
                              onClick={() => void deleteGenre(genre)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <form
              key={editingGenre?.id ?? "new-genre"}
              onSubmit={submitGenre}
              className="h-fit space-y-4 rounded-2xl border border-white/10 bg-(--card) p-5"
            >
              <h2 className="text-lg font-semibold text-white">
                {editingGenre ? "Edit genre" : "New genre"}
              </h2>
              <label className="block text-sm text-muted-foreground">
                Name
                <input
                  name="name"
                  required
                  maxLength={255}
                  defaultValue={editingGenre?.name}
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm text-muted-foreground">
                Slug
                <input
                  name="slug"
                  required
                  maxLength={255}
                  pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
                  title="Use lowercase letters, numbers, and hyphens."
                  defaultValue={editingGenre?.slug}
                  className={fieldClass}
                />
              </label>
              <label className="block text-sm text-muted-foreground">
                Description
                <textarea
                  name="description"
                  required
                  rows={4}
                  defaultValue={editingGenre?.description}
                  className={fieldClass}
                />
              </label>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={saving || loading}
                  className={buttonClass}
                >
                  {saving ? "Saving…" : editingGenre ? "Save changes" : "Add genre"}
                </button>
                {editingGenre && (
                  <button
                    type="button"
                    className="cursor-pointer rounded-xl px-3 text-sm text-muted-foreground hover:text-white"
                    onClick={() => setEditingGenre(null)}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
