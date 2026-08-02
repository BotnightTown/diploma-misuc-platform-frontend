"use client";

import { useNotificationsContext } from "@/context/NotificationsContext";
import { Check } from "lucide-react";

const NotificationsPage = () => {
  const { unreadCount, markAllRead } = useNotificationsContext();
  return (
    <div className="px-8 py-8 pb-32 max-w-2xl">
      {" "}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1
            className="text-3xl font-extrabold text-white mb-1 flex items-center gap-3"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            Notifications
            {unreadCount > 0 && (
              <span
                className="px-2.5 py-0.5 rounded-full text-sm font-bold"
                style={{ background: "var(--primary)", color: "white" }}
              >
                {unreadCount}
              </span>
            )}
          </h1>
          <p
            className="text-sm"
            style={{ color: "var(--muted-foreground)" }}
          >
            {unreadCount} unread notifications
          </p>
        </div>
        <button
          onClick={markAllRead}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all hover:opacity-80 cursor-pointer"
          style={{ background: "var(--secondary)", color: "var(--muted-foreground)" }}
        >
          <Check size={12} /> Mark all read
        </button>
      </div>
    </div>
  );
};

export default NotificationsPage;
