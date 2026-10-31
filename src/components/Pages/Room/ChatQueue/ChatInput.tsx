"use client";
import { useRoomContext } from "@/context/RoomContext";
import { sendMessage } from "@/lib/api/rooms";
import { Send, Smile } from "lucide-react";

const ChatInput = () => {
  const { room, chatInput, setChatInput } = useRoomContext();

  const handleSend = async () => {
    const trimmedMessage = chatInput.trim();
    if (!trimmedMessage || !room?.room.id) return;

    await sendMessage(trimmedMessage, room.room.id);
    setChatInput("");
  };

  return (
    <div
      className="p-4"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      <div
        className="flex items-center gap-2 rounded-xl px-3 py-2"
        style={{
          background: "var(--input-background)",
          border: "1px solid var(--border)",
        }}
      >
        <button
          style={{ color: "var(--muted-foreground)" }}
          className="hover:text-white transition-colors shrink-0 cursor-pointer"
        >
          <Smile size={16} />
        </button>
        <input
          type="text"
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleSend();
            }
          }}
          placeholder="Say something…"
          className="flex-1 bg-transparent text-sm text-white placeholder-muted outline-none"
        />
        <button
          onClick={handleSend}
          disabled={!chatInput.trim()}
          className="shrink-0 transition-all disabled:opacity-30 cursor-pointer"
        >
          <Send
            size={15}
            style={{
              color: chatInput.trim() ? "var(--primary)" : undefined,
            }}
          />
        </button>
      </div>
    </div>
  );
};

export default ChatInput;
