import { Heart } from "lucide-react";

const LikedTrack = (track: any) => {
  return (
    <button
      key={track.id}
      className="w-full flex items-center gap-4 px-4 py-3 text-left transition-all hover:opacity-80 cursor-pointer"
      style={{ borderColor: "var(--border)" }}
    >
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-white truncate">{track.title}</p>
        <p
          className="text-xs truncate"
          style={{ color: "var(--muted-foreground)" }}
        >
          {track.artist} · {track.album}
        </p>
      </div>
      <Heart
        size={14}
        className="shrink-0"
        style={{ color: "#FF4D8D", fill: "#FF4D8D" }}
      />
    </button>
  );
};

export default LikedTrack;
