import { notFound } from "next/navigation";
import Link from "next/link";
import {
  albums,
  albumDurationSec,
  getAlbum,
  getArtist,
  getTracksByIds,
  formatDuration,
} from "@/lib/mockData";
import VinylCover from "@/components/VinylCover";
import TrackRow from "@/components/TrackRow";
import AlbumPlayAllButton from "@/components/not used/AlbumPlayAllButton";

export function generateStaticParams() {
  return albums.map((a) => ({ id: a.id }));
}

export default function AlbumPage({ params }: { params: { id: string } }) {
  const album = getAlbum(params.id);
  if (!album) notFound();

  const artist = getArtist(album.artistId);
  const albumTracks = getTracksByIds(album.trackIds);
  const totalDuration = albumDurationSec(album);
  const totalMinutes = Math.round(totalDuration / 60);

  return (
    <div>
      <section
        className="border-b border-border px-6 pb-10 pt-6"
        style={{ background: `linear-gradient(180deg, ${album.palette[0]}55 0%, transparent 65%)` }}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-end">
          <VinylCover
            palette={album.palette}
            className="h-40 w-40 shrink-0 sm:h-56 sm:w-56"
          />
          <div className="min-w-0">
            <p className="text-sm uppercase tracking-[0.15em] text-muted">{album.type}</p>
            <h1 className="mt-1 font-display text-4xl font-semibold tracking-tight sm:text-6xl">
              {album.title}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted">
              {artist && (
                <Link
                  href={`/artist/${artist.id}`}
                  className="font-medium text-ink hover:underline"
                >
                  {artist.name}
                </Link>
              )}
              <span>·</span>
              <span>{album.year}</span>
              <span>·</span>
              <span>
                {albumTracks.length} треків, {totalMinutes} хв
              </span>
            </div>
            <div className="mt-5">
              <AlbumPlayAllButton tracks={albumTracks} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <div className="rounded-xl border border-border bg-surface/60 p-2">
          {albumTracks.map((track, i) => (
            <TrackRow
              key={track.id}
              track={track}
              index={i}
              showArtist={false}
            />
          ))}
        </div>
        <p className="mt-4 text-sm text-muted">
          {album.year} · {formatDuration(totalDuration)} загальна тривалість
        </p>
      </section>
    </div>
  );
}
