"use client";
import { useRoomContext } from "@/context/RoomContext";
import { List, MessageCircle } from "lucide-react";

const Tabs = () => {
  const { activeTab, setActiveTab } = useRoomContext();
  return (
    <div
      className="flex"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      {[
        { id: "chat" as const, icon: MessageCircle, label: "Live Chat" },
        { id: "queue" as const, icon: List, label: "Queue" },
      ].map(({ id, icon: Icon, label }) => (
        <button
          key={id}
          onClick={() => setActiveTab(id)}
          className="flex items-center gap-2 px-6 py-4 text-sm font-semibold transition-all relative cursor-pointer"
          style={{
            color: activeTab === id ? "#A89AFF" : "var(--muted-foreground)",
          }}
        >
          <Icon size={15} />
          {label}
          {activeTab === id && (
            <div
              className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
              style={{ background: "var(--primary)" }}
            />
          )}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
