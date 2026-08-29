"use client";

import { useRoomContext } from "@/context/RoomContext";
import { Crown, Shield } from "lucide-react";

const Chat = () => {
  // const { messages, chatEndRef } = useRoomContext();
  return (
    <div
      className="flex-1 overflow-y-auto p-4 flex flex-col gap-3"
      style={{ maxHeight: "calc(100vh - 340px)" }}
    >
      {/* {messages.map((msg) => (
        <div
          key={msg.id}
          className={`flex gap-3 group ${msg.member.id === "me" ? "flex-row-reverse" : ""}`}
        >
          <img
            src={msg.member.avatar}
            alt={msg.member.name}
            className="w-8 h-8 rounded-full object-cover shrink-0 mt-0.5"
          />
          <div
            className={`max-w-[75%] ${msg.member.id === "me" ? "items-end" : "items-start"} flex flex-col gap-1`}
          >
            <div className="flex items-center gap-2">
              {msg.member.isHost && (
                <Crown
                  size={10}
                  style={{ color: "#F59E0B" }}
                />
              )}
              {msg.member.isModerator && (
                <Shield
                  size={10}
                  style={{ color: "#FF4D8D" }}
                />
              )}
              <span className="text-xs font-semibold text-white">
                {msg.member.name.split(" ")[0]}
              </span>
              <span
                className="text-[10px]"
                style={{ color: "var(--muted-foreground)" }}
              >
                {timeAgo(msg.minutesAgo)}
              </span>
            </div>
            <div
              className="px-3 py-2 rounded-xl text-sm text-white"
              style={{
                background: msg.member.id === "me" ? "rgba(124,92,255,0.25)" : "var(--secondary)",
                border:
                  msg.member.id === "me"
                    ? "1px solid rgba(124,92,255,0.35)"
                    : "1px solid var(--border)",
              }}
            >
              {msg.content}
            </div>
            {msg.reactions.length > 0 && (
              <div className="flex gap-1">
                {msg.reactions.map((r) => (
                  <span
                    key={r.emoji}
                    className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs"
                    style={{
                      background: "var(--secondary)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {r.emoji} <span style={{ color: "var(--muted-foreground)" }}>{r.count}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      ))} */}
      {/* <div ref={chatEndRef} /> */}
    </div>
  );
};

export default Chat;
