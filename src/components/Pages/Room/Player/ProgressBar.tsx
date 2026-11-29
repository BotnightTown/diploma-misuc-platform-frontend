"use client";

import { useState } from "react";
import { useRoomContext } from "@/context/RoomContext";
import { formatDuration } from "@/lib/formatDuration";

const ProgressBar = () => {
  const { room, elapsed, seekPlayback, socketConnected } = useRoomContext();
  const duration = room?.playback?.track?.duration_seconds ?? 0;
  const trackId = room?.playback?.track?.id;
  const currentPosition = Math.min(elapsed, duration);
  const [seekDraft, setSeekDraft] = useState<{
    trackId: number | undefined;
    seconds: number;
  } | null>(null);
  const [seekErrorTrackId, setSeekErrorTrackId] = useState<number | null>(null);
  const pendingPosition = seekDraft && seekDraft.trackId === trackId ? seekDraft.seconds : null;

  const commitSeek = () => {
    if (!seekDraft) return;
    if (pendingPosition === null) {
      setSeekDraft(null);
      return;
    }
    if (!seekPlayback(pendingPosition)) setSeekErrorTrackId(trackId ?? null);
    setSeekDraft(null);
  };

  return (
    <div>
      <input
        type="range"
        min={0}
        max={Math.max(duration, 1)}
        step={1}
        value={pendingPosition ?? currentPosition}
        onChange={(event) => {
          setSeekErrorTrackId(null);
          setSeekDraft({ trackId, seconds: Number(event.target.value) });
        }}
        onPointerUp={commitSeek}
        onKeyUp={commitSeek}
        onBlur={commitSeek}
        disabled={!duration || !socketConnected}
        aria-label="Seek in track"
        className="mb-2 h-1.5 w-full cursor-pointer accent-(--primary) disabled:cursor-not-allowed"
      />
      <div
        className="flex justify-between text-[11px] tabular-nums"
        style={{ color: "var(--muted-foreground)" }}
      >
        <span>{formatDuration(pendingPosition ?? currentPosition)}</span>
        <span>{formatDuration(duration)}</span>
      </div>
      {seekErrorTrackId !== null && seekErrorTrackId === trackId && (
        <p
          className="mt-1 text-xs text-red-400"
          role="alert"
        >
          Could not seek. Check the room connection and try again.
        </p>
      )}
    </div>
  );
};

export default ProgressBar;
