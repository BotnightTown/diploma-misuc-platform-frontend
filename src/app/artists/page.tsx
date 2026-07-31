"use client";

import Link from "next/link";
import { useApiQuery } from "@/hooks/useApiQuery";
import { artistsApi, type ArtistsListResponse } from "@/lib/api/resources";
import type { HateoasResponse } from "@/lib/api/hateoas";
import { ArtistDTO } from "@/types/ArtistTypes";

export default function ArtistsPage() {
  const { data, isLoading, error } = useApiQuery<HateoasResponse<ArtistsListResponse>>(
    "artists",
    artistsApi.getAll,
    "Не вдалося завантажити список артистів",
  );
  const artists: ArtistDTO[] = data?.data.artists ?? [];

  return (
    <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <div className="mb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-[#a78bfa]">Відкривайте нове</p>
        <h1 className="font-display text-4xl font-extrabold tracking-tight">Усі артисти</h1>
        <p className="mt-2 text-muted">Оберіть виконавця, щоб перейти на його сторінку.</p>
      </div>

      {isLoading ? (
        <div className="text-muted">Завантаження...</div>
      ) : error ? (
        <div className="text-muted">{error}</div>
      ) : artists.length === 0 ? (
        <div className="text-muted">Наразі немає доступних артистів.</div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {artists.map((artist) => (
            <Link
              key={artist.id}
              href={`/artist/${artist.id}`}
              className="rounded-2xl border border-border bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-violet-400/60 hover:bg-surface-hover"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent to-teal font-bold text-white">
                  {artist.name?.slice(0, 2).toUpperCase() ?? "??"}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium text-ink">{artist.name}</p>
                  {artist.country ? <p className="text-sm text-muted">{artist.country}</p> : null}
                </div>
              </div>
              {artist.bio ? (
                <p className="mt-4 line-clamp-3 text-sm text-muted">{artist.bio}</p>
              ) : null}
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
