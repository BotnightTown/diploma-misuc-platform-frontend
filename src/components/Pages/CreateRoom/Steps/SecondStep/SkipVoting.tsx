"use client";
import Label from "../Label";
import { Crown, Shuffle, Vote } from "lucide-react";
import { useCreateRoomContext } from "@/context/CreateRoomContext";

const SkipVoting = () => {
  const { skipMode, setSkipMode, voteThreshold, setVoteThreshold, currentAccent } =
    useCreateRoomContext();
  return (
    <section>
      <Label icon={<Vote size={14} />}>Skip Mode</Label>
      <p
        className="text-xs mb-4"
        style={{ color: "var(--muted-foreground)" }}
      >
        How songs get skipped
      </p>
      <div className="grid grid-cols-3 gap-3">
        {(
          [
            {
              val: "vote",
              label: "Vote Skip",
              icon: Vote,
              desc: "Listeners vote to skip",
            },
            {
              val: "host",
              label: "Host Only",
              icon: Crown,
              desc: "Only you can skip",
            },
            {
              val: "auto",
              label: "Auto Skip",
              icon: Shuffle,
              desc: "Advance when a song ends",
            },
          ] as const
        ).map(({ val, label, icon: Icon, desc }) => (
          <button
            key={val}
            onClick={() => setSkipMode(val)}
            className="flex flex-col items-center gap-2 p-4 rounded-xl transition-all cursor-pointer"
            style={{
              background: skipMode === val ? `${currentAccent}15` : "var(--card)",
              border: `1px solid ${skipMode === val ? currentAccent + "50" : "var(--border)"}`,
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: skipMode === val ? `${currentAccent}25` : "var(--secondary)",
              }}
            >
              <Icon
                size={18}
                style={{
                  color: skipMode === val ? currentAccent : "var(--muted-foreground)",
                }}
              />
            </div>
            <div className="text-xs font-semibold text-white">{label}</div>
            <div
              className="text-[10px] text-center"
              style={{ color: "var(--muted-foreground)" }}
            >
              {desc}
            </div>
          </button>
        ))}
      </div>

      {skipMode === "vote" && (
        <div
          className="mt-4 p-4 rounded-xl"
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-white">% of active participants</span>
            <span
              className="text-sm font-bold"
              style={{ color: currentAccent }}
            >
              {voteThreshold}%
            </span>
          </div>
          <input
            type="range"
            min={20}
            max={80}
            step={5}
            value={voteThreshold}
            onChange={(e) => setVoteThreshold(Number(e.target.value))}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
            style={{ accentColor: currentAccent }}
          />
          <div
            className="flex justify-between mt-1.5 text-[10px]"
            style={{ color: "var(--muted-foreground)" }}
          >
            <span>20% (easy)</span>
            <span>80% (strict)</span>
          </div>
        </div>
      )}
    </section>
  );
};

export default SkipVoting;
