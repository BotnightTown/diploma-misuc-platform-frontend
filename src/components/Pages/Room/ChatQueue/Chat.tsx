"use client";

import { useAuthContext } from "@/context/AuthContext";
import { useRoomContext } from "@/context/RoomContext";
import { RoomMessageType } from "@/types/RoomTypes";
import { Crown, Shield } from "lucide-react";

const Chat = () => {
  const { room, chatEndRef } = useRoomContext();
  const { user } = useAuthContext();
  return (
    <div
      className="flex-1 overflow-y-auto p-4 flex flex-col gap-3"
      style={{ maxHeight: "calc(100vh - 340px)" }}
    >
      {room?.messages.map((msg: RoomMessageType) => {
        const authorRole = room.participants.find(
          (participant) => participant.user_id === msg.user_id,
        )?.role;
        return (
          <div
            key={msg.id}
            className={`flex gap-3 group ${msg.users.id === user?.id ? "flex-row-reverse" : ""}`}
          >
            <img
              src={msg.users.avatar_url}
              alt={msg.users.username}
              className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5"
            />
            <div
              className={`max-w-[75%] ${msg.users.id === user?.id ? "items-end" : "items-start"} flex flex-col gap-1`}
            >
              <div className="flex items-center gap-2">
                {authorRole === "host" && (
                  <Crown
                    size={10}
                    style={{ color: "#F59E0B" }}
                  />
                )}
                {authorRole === "co_host" && (
                  <Shield
                    size={10}
                    style={{ color: "#FF4D8D" }}
                  />
                )}
                <span className="text-xs font-semibold text-white">
                  {msg.users.username.split(" ")[0]}
                </span>
                <span
                  className="text-[10px]"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {msg.created_at}
                </span>
              </div>
              <div
                className="px-3 py-2 rounded-xl text-sm text-white"
                style={{
                  background:
                    msg.users.id === user?.id ? "rgba(33,205,195,0.25)" : "var(--secondary)",
                  border:
                    msg.users.id === user?.id
                      ? "1px solid rgba(33,205,195,0.35)"
                      : "1px solid var(--border)",
                }}
              >
                {msg.body}
              </div>
            </div>
          </div>
        );
      })}
      <div ref={chatEndRef} />
    </div>
  );
};

export default Chat;
