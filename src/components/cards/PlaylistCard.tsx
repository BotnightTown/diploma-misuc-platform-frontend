"use client";

import Link from "next/link";
import { Playlist } from "@/lib/types";
import { getTracksByIds } from "@/lib/mockData";
import VinylCover from "../media/VinylCover";
import PlayButton from "../media/PlayButton";
import { usePlayer } from "@/context/PlayerContext";

export default function PlaylistCard({ playlist }: { playlist: Playlist }) {
  const { currentTrack, isPlaying, play, togglePlay } = usePlayer();
  const playlistTracks = getTracksByIds(playlist.trackIds);
  const isThisPlaying = isPlaying && !!currentTrack && playlist.trackIds.includes(currentTrack.id);

  return (
    <Link
      href={`/playlist/${playlist.id}`}
      className="group w-40 shrink-0 sm:w-44"
    >
      <div className="relative">
        <VinylCover
          palette={playlist.palette}
          className="aspect-square"
        />
        <div className="absolute bottom-2 right-2">
          <PlayButton
            isPlaying={isThisPlaying}
            onClick={() =>
              isThisPlaying ? togglePlay() : playlistTracks[0] && play(playlistTracks[0])
            }
          />
        </div>
      </div>
      <p className="mt-3 truncate font-medium text-ink">{playlist.title}</p>
      <p className="truncate text-sm text-muted">{playlist.trackIds.length} треків</p>
    </Link>
  );
}
