"use client";

import {
  albums,
  artists,
  playlists,
  getArtist,
  getTracksByIds,
  formatCount,
} from "@/lib/mockData";
import Section from "@/components/Section";
import ArtistCard from "@/components/ArtistCard";
import AlbumCard from "@/components/AlbumCard";
import PlaylistCard from "@/components/PlaylistCard";
import VinylCover from "@/components/VinylCover";
import PlayButton from "@/components/PlayButton";
import { usePlayer } from "@/context/PlayerContext";
import Link from "next/link";

export default function HomePage() {
  const featured = albums[0];
  const featuredArtist = getArtist(featured.artistId);
  const featuredTracks = getTracksByIds(featured.trackIds);
  const { currentTrack, isPlaying, play, togglePlay } = usePlayer();
  const isFeaturedPlaying =
    isPlaying && !!currentTrack && featured.trackIds.includes(currentTrack.id);

  return (
    <div>
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-4 pt-6">
        <div
          className="relative overflow-hidden rounded-3xl border border-border p-8 sm:p-12"
          style={{
            background: `linear-gradient(120deg, ${featured.palette[0]} 0%, #0F0D10 70%)`,
          }}
        >
          <div className="relative z-10 flex flex-col items-start gap-8 sm:flex-row sm:items-center">
            <div className="relative shrink-0">
              <VinylCover
                palette={featured.palette}
                className="h-40 w-40 sm:h-52 sm:w-52"
              />
              <div className="absolute bottom-3 right-3">
                <PlayButton
                  size="lg"
                  variant="solid"
                  isPlaying={isFeaturedPlaying}
                  onClick={() =>
                    isFeaturedPlaying
                      ? togglePlay()
                      : featuredTracks[0] && play(featuredTracks[0])
                  }
                />
              </div>
            </div>
            <div className="min-w-0">
              <p className="text-sm uppercase tracking-[0.2em] text-accent">
                Новий реліз тижня
              </p>
              <h1 className="mt-2 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                {featured.title}
              </h1>
              <p className="mt-3 max-w-lg text-muted">{featuredArtist?.bio}</p>
              <div className="mt-5 flex items-center gap-3 text-sm text-muted">
                <Link
                  href={`/artist/${featuredArtist?.id}`}
                  className="font-medium text-ink hover:underline"
                >
                  {featuredArtist?.name}
                </Link>
                <span>·</span>
                <span>{featured.year}</span>
                <span>·</span>
                <span>{featured.trackIds.length} треків</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section
        title="Плейлисти для вас"
        subtitle="Зібрані під ваші звички слухання"
        href="/playlist/p1"
      >
        {playlists.map((p) => (
          <PlaylistCard key={p.id} playlist={p} />
        ))}
      </Section>

      <Section
        title="Виконавці, за якими стежать"
        subtitle="Найпопулярніше цього місяця"
        href="/artist/a1"
      >
        {artists.map((a) => (
          <ArtistCard key={a.id} artist={a} />
        ))}
      </Section>

      <Section
        title="Нові альбоми"
        subtitle="Свіжі релізи від українських виконавців"
        href="/album/al1"
      >
        {albums.map((al) => (
          <AlbumCard key={al.id} album={al} />
        ))}
      </Section>

      <section className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-4 rounded-2xl border border-border bg-surface p-6 sm:grid-cols-3">
          {artists.slice(0, 3).map((a) => (
            <div key={a.id} className="flex items-center gap-3">
              <VinylCover
                palette={a.palette}
                rounded="rounded-full"
                className="h-12 w-12 shrink-0"
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{a.name}</p>
                <p className="text-xs text-muted">
                  {formatCount(a.followers)} підписників
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
