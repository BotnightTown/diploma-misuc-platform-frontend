"use client";
import { useRouter } from "next/navigation";
import { usePlaylist } from "@/hooks/usePlaylist";
import { PlaylistSummary } from "@/types/PlaylistTypes";

//TODO: зроби окремий хук usePlaylists і через нього передавай playlistTracksCount. Воно вже готово в useProfile просто по людськи треба

const PlaylistCard = (pl: PlaylistSummary) => {
  const router = useRouter();
  const { playlistTracksCount } = usePlaylist(pl.id);
  return (
    <button
      type="button"
      onClick={() => router.push(`/playlists/${pl.id}`)}
      className="flex items-center gap-4 p-4 rounded-2xl text-left transition-all hover:opacity-90 group cursor-pointer"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <img
        src={pl.cover_url}
        alt={pl.title}
        className="w-12 h-12 rounded-xl object-cover shrink-0"
      />
      <div className="flex-1 min-w-0">
        <p
          className="text-sm font-bold text-white truncate"
          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
        >
          {pl.title}
        </p>
        <p
          className="text-xs truncate mt-0.5"
          style={{ color: "var(--muted-foreground)" }}
        >
          {pl.description}
        </p>
      </div>
      <div
        className="text-xs shrink-0"
        style={{ color: "var(--muted-foreground)" }}
      >
        {playlistTracksCount} tracks
      </div>
    </button>
  );
};

export default PlaylistCard;
