"use client";

import { useRoomContext } from "@/context/RoomContext";
import { Check, Volume2 } from "lucide-react";

const VolumeSkip = () => {
  const { userVotedSkip, setUserVotedSkip, voteSkipCount, setVoteSkipCount } = useRoomContext();
  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2 flex-1">
        <Volume2
          size={14}
          style={{ color: "var(--muted-foreground)" }}
          className="shrink-0"
        />
        <div
          className="flex-1 h-1 rounded-full overflow-hidden cursor-pointer"
          style={{ background: "rgba(255,255,255,0.1)" }}
        >
          <div
            className="h-full w-3/4 rounded-full"
            style={{ background: "rgba(255,255,255,0.4)" }}
          />
        </div>
      </div>
      <button
        onClick={() => {
          if (!userVotedSkip) {
            setUserVotedSkip(true);
            setVoteSkipCount((prevCount: number) => prevCount + 1);
          }
        }}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer"
        style={{
          background: userVotedSkip ? "rgba(255,77,141,0.15)" : "var(--secondary)",
          color: userVotedSkip ? "#FF4D8D" : "var(--muted-foreground)",
          border: userVotedSkip ? "1px solid rgba(255,77,141,0.3)" : "1px solid transparent",
        }}
      >
        {userVotedSkip && <Check size={11} />}
        Skip · {voteSkipCount}/10
      </button>
    </div>
  );
};

export default VolumeSkip;
