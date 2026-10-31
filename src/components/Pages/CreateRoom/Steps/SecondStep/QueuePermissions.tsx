"use client";
import { Check, Crown, ListMusic, Mic2, Users } from "lucide-react";
import Label from "../Label";
import { useCreateRoomContext } from "@/context/CreateRoomContext";

const QueuePermissions = () => {
  const { queuePerm, setQueuePerm, currentAccent } = useCreateRoomContext();

  return (
    <section>
      <Label icon={<ListMusic size={14} />}>Queue Permissions</Label>
      <p
        className="text-xs mb-4"
        style={{ color: "var(--muted-foreground)" }}
      >
        Who can add songs to the queue?
      </p>
      <div className="flex flex-col gap-2">
        {(
          [
            {
              val: "everyone",
              icon: Users,
              label: "Everyone",
              desc: "Any listener can add songs",
            },
            {
              val: "friends",
              icon: Users,
              label: "Friends only",
              desc: "Only your friends can add songs",
            },
            {
              val: "moderators",
              icon: Mic2,
              label: "Co-hosts & Host",
              desc: "Only room hosts and co-hosts can add",
            },
            {
              val: "host",
              icon: Crown,
              label: "Host only",
              desc: "You control every song",
            },
          ] as const
        ).map(({ val, icon: Icon, label, desc }) => (
          <button
            key={val}
            onClick={() => setQueuePerm(val)}
            className="flex items-center gap-4 p-4 rounded-xl text-left transition-all cursor-pointer"
            style={{
              background: queuePerm === val ? `${currentAccent}12` : "var(--card)",
              border: `1px solid ${queuePerm === val ? currentAccent + "45" : "var(--border)"}`,
            }}
          >
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{
                background: queuePerm === val ? `${currentAccent}25` : "var(--secondary)",
              }}
            >
              <Icon
                size={16}
                style={{
                  color: queuePerm === val ? currentAccent : "var(--muted-foreground)",
                }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-white">{label}</div>
              <div
                className="text-xs"
                style={{ color: "var(--muted-foreground)" }}
              >
                {desc}
              </div>
            </div>
            <div
              className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all"
              style={{
                borderColor: queuePerm === val ? currentAccent : "var(--border)",
                background: queuePerm === val ? currentAccent : "transparent",
              }}
            >
              {queuePerm === val && (
                <Check
                  size={11}
                  className="text-white"
                />
              )}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
};

export default QueuePermissions;
