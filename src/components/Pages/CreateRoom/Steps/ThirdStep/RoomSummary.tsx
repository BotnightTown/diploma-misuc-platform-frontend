"use client";
import { ChevronDown, Globe, Radio, Users, Vote } from "lucide-react";
import Label from "../Label";
import { useCreateRoomContext } from "@/context/CreateRoomContext";

const RoomSummary = () => {
  const {
    selectedCover,
    name,
    description,
    selectedGenres,
    currentAccent,
    maxListeners,
    queuePerm,
    skipMode,
    voteThreshold,
    customCoverPreview,
  } = useCreateRoomContext();

  const queuePermissionLabels = {
    everyone: "Everyone",
    friends: "Friends",
    moderators: "Co-hosts",
    host: "Host only",
  };
  return (
    <section>
      <Label icon={<Radio size={14} />}>Room Summary</Label>
      <div
        className="rounded-2xl overflow-hidden"
        style={{ border: "1px solid var(--border)" }}
      >
        <div
          className="h-20 relative bg-cover bg-center"
          style={
            customCoverPreview
              ? { backgroundImage: `url(${customCoverPreview})` }
              : { background: selectedCover.value }
          }
        >
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to bottom, transparent 30%, rgba(0,0,0,0.5) 100%)",
            }}
          />
          <div className="absolute bottom-3 left-4">
            <div
              className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold"
              style={{
                background: "rgba(34,197,94,0.2)",
                color: "#22C55E",
                border: "1px solid rgba(34,197,94,0.3)",
              }}
            >
              <span
                className="live-dot w-1.5 h-1.5 rounded-full inline-block"
                style={{ background: "#22C55E" }}
              />{" "}
              LIVE
            </div>
          </div>
        </div>
        <div
          className="p-4"
          style={{ background: "var(--card)" }}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <div
                className="font-bold text-white"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                {name}
              </div>
              {description && (
                <div
                  className="text-xs mt-0.5"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {description}
                </div>
              )}
            </div>
            <div
              className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] shrink-0"
              style={{
                background: "var(--secondary)",
                color: "var(--muted-foreground)",
              }}
            >
              <Globe size={10} />
              Public
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 mb-3">
            {selectedGenres.map((g) => (
              <span
                key={g}
                className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                style={{
                  background: `${currentAccent}20`,
                  color: currentAccent,
                }}
              >
                {g}
              </span>
            ))}
          </div>
          <div
            className="flex gap-4 text-xs"
            style={{ color: "var(--muted-foreground)" }}
          >
            <span className="flex items-center gap-1">
              <Users size={11} /> Max {maxListeners}
            </span>
            <span className="flex items-center gap-1">
              <ChevronDown size={11} /> {queuePermissionLabels[queuePerm]} queue
            </span>
            <span className="flex items-center gap-1">
              <Vote size={11} />{" "}
              {skipMode === "vote" ? `${voteThreshold}% vote` : `${skipMode} skip`}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoomSummary;
