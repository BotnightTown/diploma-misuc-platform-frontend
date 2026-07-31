import { Track } from "@/types/MockTypes";
import TrackRow from "./TrackRow";

export default function ArtistTopTracks({ tracks }: { tracks: Track[] }) {
  return (
    <div className="rounded-xl border border-border bg-surface/60 p-2">
      {tracks.map((track, i) => (
        <TrackRow
          key={track.id}
          track={track}
          index={i}
          showArtist={false}
        />
      ))}
    </div>
  );
}
