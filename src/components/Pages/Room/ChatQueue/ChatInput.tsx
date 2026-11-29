"use client";
import { useState } from "react";
import { useRoomContext } from "@/context/RoomContext";
import { Send, Smile } from "lucide-react";

const ChatInput = () => {
  const { room, chatInput, setChatInput, sendChatMessage, socketConnected, socketError } =
    useRoomContext();
  const [emojiPickerOpen, setEmojiPickerOpen] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const handleSend = () => {
    const trimmedMessage = chatInput.trim();
    if (!trimmedMessage || !room?.room.id || !room.room.allow_chat) return;

    if (!sendChatMessage(trimmedMessage)) {
      setSendError("Connecting to the room. Try sending again in a moment.");
      return;
    }
    setSendError(null);
    setChatInput("");
  };

  return (
    <div
      className="p-4"
      style={{ borderTop: "1px solid var(--border)" }}
    >
      {!room?.room.allow_chat ? (
        <p className="mb-2 text-xs text-muted-foreground">Chat is disabled in this room.</p>
      ) : null}
      {(sendError || socketError) && (
        <p
          className="mb-2 text-xs text-red-400"
          role="alert"
        >
          {sendError ?? socketError}
        </p>
      )}
      <div
        className="flex items-center gap-2 rounded-xl px-3 py-2"
        style={{
          background: "var(--input-background)",
          border: "1px solid var(--border)",
        }}
      >
        <button
          type="button"
          aria-label="Insert emoji"
          aria-expanded={emojiPickerOpen}
          onClick={() => setEmojiPickerOpen((open) => !open)}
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
          disabled={!room?.room.allow_chat}
          placeholder="Say something…"
          className="flex-1 bg-transparent text-sm text-white placeholder-muted outline-none"
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={!chatInput.trim() || !room?.room.allow_chat}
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
      {emojiPickerOpen && (
        <div
          className="mt-2 flex gap-2 rounded-lg bg-(--secondary) p-2"
          role="group"
          aria-label="Emoji"
        >
          {["😀", "😂", "❤️", "🔥", "🎵", "👏"].map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => {
                setChatInput((current) => `${current}${emoji}`);
                setEmojiPickerOpen(false);
              }}
              className="rounded p-1 hover:bg-white/10"
              aria-label={`Insert ${emoji}`}
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
      {!socketConnected && room?.room.allow_chat && (
        <p className="mt-2 text-[10px] text-muted-foreground">Connecting to live chat…</p>
      )}
    </div>
  );
};

export default ChatInput;
