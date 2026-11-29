"use client";

import { useAuthContext } from "@/context/AuthContext";
import { useRoomContext } from "@/context/RoomContext";
import { Volume2, VolumeX } from "lucide-react";

const VolumeSkip = () => {
  const { room, volume, setVolume, voteTrack, socketConnected } = useRoomContext();
  const { user } = useAuthContext();
  const currentQueueItem = room?.queue.find((item) => item.id === room.playback?.queueId);
  const myVote = currentQueueItem?.room_votes.find((vote) => vote.user_id === user?.id)?.vote;
  const skipVotes = currentQueueItem?.room_votes.filter((vote) => vote.vote === "skip").length ?? 0;
  const threshold = room
    ? Math.max(1, Math.ceil((room.participants.length * room.room.vote_threshold) / 100))
    : 1;
  const canVote = !!currentQueueItem && room?.room.skip_mode === "vote" && socketConnected;

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2 flex-1">
        {volume === 0 ? (
          <VolumeX
            size={14}
            className="shrink-0 text-muted-foreground"
          />
        ) : (
          <Volume2
            size={14}
            className="shrink-0 text-muted-foreground"
          />
        )}
        <input
          type="range"
          min={0}
          max={1}
          step={0.005}
          value={volume}
          onChange={(event) => setVolume(Number(event.target.value))}
          aria-label="Volume"
          className="flex-1 accent-(--primary)"
        />
      </div>
      <button
        type="button"
        onClick={() =>
          currentQueueItem && voteTrack(currentQueueItem.id, myVote === "skip" ? "keep" : "skip")
        }
        disabled={!canVote}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all disabled:opacity-40"
        style={{
          background: myVote === "skip" ? "rgba(255,77,141,0.15)" : "var(--secondary)",
          color: myVote === "skip" ? "#FF4D8D" : "var(--muted-foreground)",
          border: myVote === "skip" ? "1px solid rgba(255,77,141,0.3)" : "1px solid transparent",
        }}
      >
        Skip · {skipVotes}/{threshold}
      </button>
    </div>
  );
};

export default VolumeSkip;
