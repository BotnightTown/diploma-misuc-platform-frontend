"use client";

import { useRoomContext } from "@/context/RoomContext";
import { Users } from "lucide-react";
import SectionLabel from "./SectionLabel";
import MemberRow from "./MemberRow";

const Members = () => {
  const { room, accentColor } = useRoomContext();
  return (
    <div
      className="w-64 shrink-0 flex flex-col"
      style={{ background: "rgba(0,0,0,0.1)" }}
    >
      <div
        className="flex items-center justify-between px-4 py-4"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <div
          className="flex items-center gap-2 text-sm font-semibold text-white"
          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
        >
          <Users size={14} /> Members
        </div>
        <span
          className="text-xs"
          style={{ color: "var(--muted-foreground)" }}
        >
          {room.members.length}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-1">
        <SectionLabel label="Host" />
        {room.members
          .filter((m) => m.isHost)
          .map((m) => (
            <MemberRow
              key={m.id}
              member={m}
              accentColor={accentColor}
            />
          ))}
        {room.members.some((m) => m.isModerator) && (
          <>
            <SectionLabel label="Moderators" />
            {room.members
              .filter((m) => m.isModerator)
              .map((m) => (
                <MemberRow
                  key={m.id}
                  member={m}
                  accentColor={accentColor}
                />
              ))}
          </>
        )}
        <SectionLabel
          label={`Listeners · ${room.members.filter((m) => !m.isHost && !m.isModerator).length}`}
        />
        {room.members
          .filter((m) => !m.isHost && !m.isModerator)
          .map((m) => (
            <MemberRow
              key={m.id}
              member={m}
              accentColor={accentColor}
            />
          ))}
      </div>

      <div
        className="p-4"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Listeners", value: room.listeners.toLocaleString() },
            {
              label: "Duration",
              value: `${Math.floor(room.sessionMinutes / 60)}h ${room.sessionMinutes % 60}m`,
            },
            { label: "Songs played", value: "12" },
            { label: "Queue votes", value: "84" },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="p-2 rounded-lg"
              style={{ background: "var(--secondary)" }}
            >
              <div className="text-xs font-bold text-white">{value}</div>
              <div
                className="text-[10px]"
                style={{ color: "var(--muted-foreground)" }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 pb-4">
        <div
          className="p-3 rounded-xl"
          style={{
            background: "rgba(124,92,255,0.1)",
            border: "1px solid rgba(124,92,255,0.2)",
          }}
        >
          <div
            className="text-xs font-semibold mb-2"
            style={{ color: "#A89AFF" }}
          >
            Active Poll
          </div>
          <p className="text-xs text-white mb-3">Which genre should we play next?</p>
          {[
            ["Techno", "34%"],
            ["Ambient", "28%"],
            ["House", "38%"],
          ].map(([opt, pct], i) => (
            <div
              key={opt}
              className="mb-2"
            >
              <div
                className="flex justify-between text-[10px] mb-1"
                style={{ color: "var(--muted-foreground)" }}
              >
                <span>{opt}</span>
                <span>{pct}</span>
              </div>
              <div
                className="h-1 rounded-full overflow-hidden"
                style={{ background: "rgba(255,255,255,0.08)" }}
              >
                <div
                  className="h-full rounded-full"
                  style={{
                    width: pct,
                    background: ["#7C5CFF", "#FF4D8D", "#A89AFF"][i],
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Members;
