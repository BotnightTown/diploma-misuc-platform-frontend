"use client";
import { useCreateRoomContext } from "@/context/CreateRoomContext";
import { Music } from "lucide-react";

const Chat = () => {
  const { allowChat, setAllowChat, currentAccent } = useCreateRoomContext();
  return (
    <section>
      <div
        className="flex items-center justify-between p-4 rounded-xl"
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
        }}
      >
        <div className="flex items-start gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: "var(--secondary)" }}
          >
            <Music
              size={16}
              style={{ color: "var(--muted-foreground)" }}
            />
          </div>
          <div>
            <div className="text-sm font-semibold text-white">Live Chat</div>
            <div
              className="text-xs"
              style={{ color: "var(--muted-foreground)" }}
            >
              Let listeners chat in real-time
            </div>
          </div>
        </div>
        <button
          onClick={() => setAllowChat(!allowChat)}
          className="w-12 h-6 rounded-full relative transition-all duration-300 shrink-0 cursor-pointer"
          style={{
            background: allowChat ? currentAccent : "var(--secondary)",
          }}
        >
          <div
            className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all"
            style={{ left: allowChat ? "26px" : "4px" }}
          />
        </button>
      </div>
    </section>
  );
};

export default Chat;
