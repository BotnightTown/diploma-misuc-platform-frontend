"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import VinylCover from "@/components/VinylCover";
import FollowButton from "@/components/FollowButton";
import { useArtist } from "@/hooks/useArtist";
import { useAuth } from "@/context/AuthContext";

export default function ArtistPage() {
  const { artistId } = useParams<{ artistId: string }>();
  const { isLoading: authLoading } = useAuth();
  const { artist, error, isLoading } = useArtist(Number(artistId));

  if (authLoading || isLoading) {
    return <div className="mx-auto max-w-7xl px-6 py-16 text-muted">Завантаження...</div>;
  }

  if (error || !artist) {
    return <div className="mx-auto max-w-7xl px-6 py-16 text-center text-muted">{error}</div>;
  }

  return (
    <div>
      <section
        className="relative border-b border-border px-6 pb-10 pt-6"
        style={{
          background: `linear-gradient(180deg, #8C6FB0 33%, transparent 60%)`,
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 sm:flex-row sm:items-end">
          <VinylCover
            palette={["#8C6FB0", "#4A315D"]}
            rounded="rounded-full"
            className="h-40 w-40 shrink-0 sm:h-56 sm:w-56"
          />
          <div>
            {/* <div className="flex items-center gap-2">
              <p className="text-sm text-muted">
                {artist.data.isVerified ? "Перевірений виконавець" : "Виконавець"}
              </p>
              {artist.isVerified && <BadgeCheck className="h-4 w-4 text-teal" />}
            </div> */}
            <h1 className="mt-1 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
              {artist.data.name}
            </h1>
            {/* <p className="mt-3 text-sm text-muted">{formatCount(artist.followers)} підписників</p> */}
            <div className="mt-5 flex items-center gap-3">
              <FollowButton />
              {/* <span className="rounded-full border border-border px-3 py-1.5 text-xs text-muted">
                {artist.genre}
              </span> */}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <h2 className="mb-4 font-display text-2xl font-semibold tracking-tight">Популярне</h2>
        {/* <ArtistTopTracks tracks={topTracks} /> */}
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-5 flex items-end justify-between">
          <h2 className="font-display text-2xl font-semibold tracking-tight">Дискографія</h2>
        </div>
        {/* <div className="flex gap-5 overflow-x-auto pb-2">
          {albums.map((album) => (
            <AlbumCard
              key={album.id}
              album={album}
            />
          ))}
        </div> */}
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <h2 className="mb-4 font-display text-2xl font-semibold tracking-tight">Про виконавця</h2>
        <p className="max-w-2xl text-muted">{artist.data.bio}</p>
        <Link
          href="/"
          className="mt-4 inline-block text-sm text-accent hover:underline"
        >
          ← Повернутися на головну
        </Link>
      </section>
    </div>
  );
}
