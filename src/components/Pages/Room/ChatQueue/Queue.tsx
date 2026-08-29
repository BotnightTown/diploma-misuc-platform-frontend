"use client";

import { useRoomContext } from "@/context/RoomContext";
import { ChevronDown, ChevronUp, Clock, Music, ThumbsUp } from "lucide-react";

const Queue = () => {
  const { room, queueItems, voteQueue } = useRoomContext();

  return (
    <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
      <div
        className="text-xs font-semibold flex items-center gap-2 mb-1"
        style={{ color: "var(--muted-foreground)" }}
      >
        <Music size={12} /> UP NEXT · {queueItems.length} SONGS
      </div>
      {queueItems.map((item, i) => (
        <div
          key={item.id}
          className="flex items-center gap-3 p-3 rounded-xl transition-all"
          style={{
            background: "var(--secondary)",
            border: "1px solid var(--border)",
          }}
        >
          <span
            className="text-xs w-4 shrink-0 tabular-nums"
            style={{ color: "var(--muted-foreground)" }}
          >
            {i + 1}
          </span>
          <img
            src={item.song.coverUrl}
            alt=""
            className="w-10 h-10 rounded-xl object-cover shrink-0"
          />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold text-white truncate">{item.song.title}</div>
            <div
              className="text-xs flex items-center gap-2"
              style={{ color: "var(--muted-foreground)" }}
            >
              <span className="truncate">{item.song.artist}</span>
              <span>·</span>
              <span className="shrink-0">Added by {item.addedBy.split(" ")[0]}</span>
            </div>
          </div>
          <span
            className="text-xs shrink-0"
            style={{ color: "var(--muted-foreground)" }}
          >
            {item.song.duration}
          </span>
          <div className="flex flex-col gap-0.5 shrink-0">
            <button
              onClick={() => voteQueue(item.id, 1)}
              className="p-1 rounded transition-colors cursor-pointer"
              style={{
                color: item.userVoted ? "#A89AFF" : "var(--muted-foreground)",
              }}
            >
              <ChevronUp size={14} />
            </button>
            <span
              className="text-[10px] text-center font-bold tabular-nums"
              style={{
                color: item.votes > 10 ? "#A89AFF" : "var(--muted-foreground)",
              }}
            >
              {item.votes}
            </span>
            <button
              onClick={() => voteQueue(item.id, -1)}
              className="p-1 rounded transition-colors hover:text-red-400 cursor-pointer"
              style={{ color: "var(--muted-foreground)" }}
            >
              <ChevronDown size={14} />
            </button>
          </div>
        </div>
      ))}
      <button
        className="flex items-center justify-center gap-2 p-3 rounded-xl text-sm font-medium transition-all hover:opacity-80 mt-2 cursor-pointer"
        style={{
          background: "rgba(124,92,255,0.1)",
          color: "#A89AFF",
          border: "1px dashed rgba(124,92,255,0.35)",
        }}
      >
        <Music size={14} /> Add song to queue
      </button>

      <div
        className="text-xs font-semibold flex items-center gap-2 mt-4 mb-1"
        style={{ color: "var(--muted-foreground)" }}
      >
        <Clock size={12} /> RECENTLY PLAYED
      </div>
      <div
        className="flex items-center gap-3 p-3 rounded-xl opacity-50"
        style={{ background: "var(--secondary)" }}
      >
        <img
          src={room.currentSong.coverUrl}
          alt=""
          className="w-10 h-10 rounded-xl object-cover shrink-0"
        />
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-white truncate">{room.currentSong.title}</div>
          <div
            className="text-xs truncate"
            style={{ color: "var(--muted-foreground)" }}
          >
            {room.currentSong.artist}
          </div>
        </div>
        <ThumbsUp
          size={13}
          style={{ color: "var(--muted-foreground)" }}
          className="shrink-0"
        />
      </div>
    </div>
  );
};

export default Queue;
