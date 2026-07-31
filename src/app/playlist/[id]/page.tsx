"use client";
import { useParams } from "next/navigation";
import VinylCover from "@/components/VinylCover";
import { Lock, Globe } from "lucide-react";
import { usePlaylist } from "@/hooks/usePlaylist";

export default function PlaylistPage() {
  const { id } = useParams<{ id: string }>();
  const { playlist, playlistTracks, error, isLoading } = usePlaylist(Number(id));

  if (isLoading) {
    return <div className="mx-auto max-w-7xl px-6 py-16 text-muted">Завантаження...</div>;
  }

  if (error || !playlist) {
    return <div className="mx-auto max-w-7xl px-6 py-16 text-center text-muted">{error}</div>;
  }

  return (
    <div>
      <section
        className="border-b border-border px-6 pb-10 pt-6"
        style={{
          background: `linear-gradient(180deg, #8C6FB0 33%, transparent 60%)`,
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-end">
          <VinylCover
            palette={["#8C6FB0", "#4A315D"]}
            className="h-40 w-40 shrink-0 sm:h-56 sm:w-56"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-sm text-muted">
              {playlist.data.is_public ? (
                <Globe className="h-3.5 w-3.5" />
              ) : (
                <Lock className="h-3.5 w-3.5" />
              )}
              <span>{playlist.data.is_public ? "Публічний плейлист" : "Приватний плейлист"}</span>
            </div>
            <h1 className="mt-1 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
              {playlist.data.title}
            </h1>
            <p className="mt-3 max-w-xl text-muted">{playlist.data.description}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
              <span>{playlistTracks?.data.length ?? 0} треків</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <p className="text-sm text-muted">
          Список треків буде доступний у цьому плейлисті незабаром.
        </p>
      </section>
    </div>
  );
}
