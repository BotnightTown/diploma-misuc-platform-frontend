"use client";

import Link from "next/link";
import { getArtist, getTracksByIds } from "@/lib/mockData";
import VinylCover from "../VinylCover";
import PlayButton from "../PlayButton";
import { usePlayer } from "@/context/PlayerContext";
import { Album } from "@/types/MockTypes";

export default function AlbumCard({ album }: { album: Album }) {
  const artist = getArtist(album.artistId);
  const { currentTrack, isPlaying, play, togglePlay } = usePlayer();
  const albumTracks = getTracksByIds(album.trackIds);
  const isThisAlbumPlaying =
    isPlaying && !!currentTrack && album.trackIds.includes(currentTrack.id);

  return (
    <Link
      href={`/album/${album.id}`}
      className="group w-40 shrink-0 sm:w-44"
    >
      <div className="relative">
        <VinylCover
          palette={album.palette}
          className="aspect-square"
        />
        <div className="absolute bottom-2 right-2">
          <PlayButton
            isPlaying={isThisAlbumPlaying}
            onClick={() =>
              isThisAlbumPlaying ? togglePlay() : albumTracks[0] && play(albumTracks[0])
            }
          />
        </div>
      </div>
      <p className="mt-3 truncate font-medium text-ink">{album.title}</p>
      <p className="truncate text-sm text-muted">
        {album.year} · {artist?.name}
      </p>
    </Link>
  );
}
