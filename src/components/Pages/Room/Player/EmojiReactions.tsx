"use client";

import { useRoomContext } from "@/context/RoomContext";

const EmojiReactions = () => {
  const { reactions, sendReaction, floatingReactions } = useRoomContext();
  return (
    <div className="relative">
      <div
        className="text-xs mb-2"
        style={{ color: "var(--muted-foreground)" }}
      >
        React
      </div>
      <div className="flex gap-2 flex-wrap">
        {reactions.map((emoji) => (
          <button
            key={emoji}
            onClick={() => sendReaction(emoji)}
            className="text-lg hover:scale-125 transition-transform active:scale-95"
          >
            {emoji}
          </button>
        ))}
      </div>
      <div className="absolute bottom-full left-0 right-0 h-24 pointer-events-none overflow-hidden">
        {floatingReactions.map((r) => (
          <div
            key={r.id}
            className="absolute bottom-0 reaction-float text-2xl"
            style={{ left: `${r.x}%` }}
          >
            {r.emoji}
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmojiReactions;
