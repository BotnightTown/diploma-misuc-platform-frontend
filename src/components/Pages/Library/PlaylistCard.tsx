"use client";

import { useRouter } from "next/navigation";
import { Lock, ListMusic } from "lucide-react";
import type { PlaylistSummary } from "@/types/library";

export default function PlaylistCard({ playlist }: { playlist: PlaylistSummary }) {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push(`/playlists/${playlist.id}`)}
      className="text-left p-3 rounded-xl transition-all hover:scale-[1.02] hover:opacity-90 cursor-pointer"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <div
        className="w-full aspect-square rounded-lg mb-3 flex items-center justify-center overflow-hidden"
        style={{ background: "var(--secondary)" }}
      >
        {playlist.cover_url ? (
          <img
            src={playlist.cover_url}
            alt=""
            className="w-full h-full object-cover"
          />
        ) : (
          <ListMusic
            size={28}
            style={{ color: "var(--muted-foreground)" }}
          />
        )}
      </div>
      <div className="flex items-center gap-1.5 mb-0.5">
        <p className="text-sm font-semibold text-white truncate">{playlist.title}</p>
        {!playlist.is_public && (
          <Lock
            size={11}
            style={{ color: "var(--muted-foreground)" }}
            className="shrink-0"
          />
        )}
      </div>
      <p
        className="text-xs truncate"
        style={{ color: "var(--muted-foreground)" }}
      >
        {playlist.trackCount} tracks
      </p>
    </button>
  );
}
