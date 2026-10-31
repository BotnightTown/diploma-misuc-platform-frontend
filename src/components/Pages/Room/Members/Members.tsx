"use client";

import { useRoomContext } from "@/context/RoomContext";
import { Users } from "lucide-react";
import SectionLabel from "./SectionLabel";
import MemberRow from "./MemberRow";

const Members = () => {
  const { room } = useRoomContext();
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
          {room?.participants.length}
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-1">
        <SectionLabel label="Host" />
        {room?.participants
          .filter((m) => m.role === "host")
          .map((m) => (
            <MemberRow
              key={m.user_id}
              member={m}
            />
          ))}
        {room?.participants.some((m) => m.role === "co_host") && (
          <>
            <SectionLabel label="Co-hosts" />
            {room?.participants
              .filter((m) => m.role === "co_host")
              .map((m) => (
                <MemberRow
                  key={m.user_id}
                  member={m}
                />
              ))}
          </>
        )}
        <SectionLabel
          label={`Listeners · ${room?.participants.filter((m) => m.role === "listener").length}`}
        />
        {room?.participants
          .filter((m) => m.role === "listener")
          .map((m) => (
            <MemberRow
              key={m.user_id}
              member={m}
            />
          ))}
      </div>

      <div
        className="p-4"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Listeners", value: room?.participants.length },
            {
              label: "Duration",
              value: `${room?.room.created_at}h ${room?.room.created_at}m`,
            },
            { label: "Songs played", value: "12" },
            { label: "Queue votes", value: "88" },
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
    </div>
  );
};

export default Members;
