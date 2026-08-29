"use client";

import { useRouter } from "next/navigation";
import { Disc3 } from "lucide-react";
import type { Album } from "@/types/library";

export default function AlbumCard({ album }: { album: Album }) {
  const router = useRouter();

  return (
    <button
      onClick={() => router.push(`/albums/${album.id}`)}
      className="text-left p-3 rounded-xl transition-all hover:scale-[1.02] hover:opacity-90 cursor-pointer"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <div
        className="w-full aspect-square rounded-lg mb-3 flex items-center justify-center overflow-hidden"
        style={{ background: "var(--secondary)" }}
      >
        {album.cover_url ? (
          <img
            src={album.cover_url}
            alt=""
            className="w-full h-full object-cover"
          />
        ) : (
          <Disc3
            size={28}
            style={{ color: "var(--muted-foreground)" }}
          />
        )}
      </div>
      <p className="text-sm font-semibold text-white truncate mb-0.5">{album.title}</p>
      <p
        className="text-xs truncate"
        style={{ color: "var(--muted-foreground)" }}
      >
        {album.artist} · {album.release_year}
      </p>
    </button>
  );
}
