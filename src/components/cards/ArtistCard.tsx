import Link from "next/link";
import { formatCount } from "@/lib/mockData";
import VinylCover from "../media/VinylCover";
import { BadgeCheck } from "lucide-react";
import { Artist } from "@/types/MockTypes";

export default function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <Link
      href={`/artist/${artist.id}`}
      className="group w-40 shrink-0 sm:w-44"
    >
      <VinylCover
        palette={artist.palette}
        rounded="rounded-full"
        className="aspect-square"
      />
      <div className="mt-3 flex items-center gap-1">
        <p className="truncate font-medium text-ink">{artist.name}</p>
        {artist.isVerified && <BadgeCheck className="h-4 w-4 shrink-0 text-teal" />}
      </div>
      <p className="text-sm text-muted">{formatCount(artist.monthlyListeners)} слухачів/міс.</p>
    </Link>
  );
}
