"use client";

import { useAuthContext } from "@/context/AuthContext";
import { useRoomContext } from "@/context/RoomContext";
import { ChevronDown, ChevronUp, Music } from "lucide-react";
import Link from "next/link";
import { formatDuration } from "@/lib/formatDuration";

const Queue = () => {
  const { room, voteTrack, socketConnected } = useRoomContext();
  const { user } = useAuthContext();

  return (
    <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
      <div className="text-xs font-semibold flex items-center gap-2 mb-1 text-muted-foreground">
        <Music size={12} /> UP NEXT · {room?.queue.length ?? 0} SONGS
      </div>
      {room?.queue.map((item) => {
        const skipVotes = item.room_votes.filter((vote) => vote.vote === "skip").length;
        const keepVotes = item.room_votes.filter((vote) => vote.vote === "keep").length;
        const myVote = item.room_votes.find((vote) => vote.user_id === user?.id)?.vote;
        const canVote = socketConnected && room.room.skip_mode === "vote";

        return (
          <div
            key={item.id}
            className="flex items-center gap-3 p-3 rounded-xl"
            style={{ background: "var(--secondary)", border: "1px solid var(--border)" }}
          >
            <span className="text-xs w-4 shrink-0 tabular-nums text-muted-foreground">
              {room.queue.indexOf(item) + 1}
            </span>
            <img
              src={item.tracks.albums.cover_url}
              alt=""
              className="w-10 h-10 rounded-xl object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-white truncate">{item.tracks.title}</div>
              <div className="text-xs truncate text-muted-foreground">
                {item.tracks.artists.name}
              </div>
            </div>
            <span className="text-xs shrink-0 text-muted-foreground">
              {formatDuration(item.tracks.duration_seconds)}
            </span>
            <div className="flex flex-col gap-0.5 shrink-0">
              <button
                type="button"
                onClick={() => voteTrack(item.id, myVote === "keep" ? "skip" : "keep")}
                disabled={!canVote}
                aria-label={`Vote to keep ${item.tracks.title}`}
                title="Vote to keep this track"
                className="p-1 rounded transition-colors disabled:opacity-40"
                style={{ color: myVote === "keep" ? "#21CDC3" : "var(--muted-foreground)" }}
              >
                <ChevronUp size={14} />
              </button>
              <span className="text-[10px] text-center font-bold tabular-nums text-muted-foreground">
                +{keepVotes} / −{skipVotes}
              </span>
              <button
                type="button"
                onClick={() => voteTrack(item.id, myVote === "skip" ? "keep" : "skip")}
                disabled={!canVote}
                aria-label={`Vote to skip ${item.tracks.title}`}
                title="Vote to skip this track"
                className="p-1 rounded transition-colors disabled:opacity-40"
                style={{ color: myVote === "skip" ? "#FF4D8D" : "var(--muted-foreground)" }}
              >
                <ChevronDown size={14} />
              </button>
            </div>
          </div>
        );
      })}
      {room?.queue.length === 0 && (
        <p className="text-sm text-muted-foreground">The queue is empty.</p>
      )}
      <Link
        href="/library"
        className="flex items-center justify-center gap-2 p-3 rounded-xl text-sm font-medium transition-all hover:opacity-80 mt-2"
        style={{
          background: "rgba(33,205,195,0.1)",
          color: "#21CDC3",
          border: "1px dashed rgba(33,205,195,0.35)",
        }}
      >
        <Music size={14} /> Add song to queue
      </Link>
    </div>
  );
};

export default Queue;
