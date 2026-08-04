"use client";

import NotificationCard from "@/components/Pages/Notifications/NotificationCard";
import NotificationsFilter from "@/components/Pages/Notifications/NotificationsFilter";
import { useNotificationsContext } from "@/context/NotificationsContext";
import { Bell, Check } from "lucide-react";

const NotificationsPage = () => {
  const { unreadCount, markAllRead, visible } = useNotificationsContext();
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
      <NotificationsFilter />
      <div className="flex flex-col gap-2">
        {visible.length === 0 ? (
          <div
            className="py-24 flex flex-col items-center gap-3"
            style={{ color: "var(--muted-foreground)" }}
          >
            <Bell
              size={40}
              className="opacity-20"
            />
            <p className="text-sm">You're all caught up!</p>
          </div>
        ) : (
          visible.map((data) => {
            return (
              <NotificationCard
                key={data.id}
                {...data}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

export default NotificationsPage;
