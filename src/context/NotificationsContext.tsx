"use client";

import { AppNotification } from "@/types/NotificationTypes";
import { createContext, useContext, useState } from "react";
import { NOTIFICATIONS } from "../../mock/src/data/mockData";

interface NotificationsContextType {
  notifications: AppNotification[];
  filter: "all" | "unread";
  setFilter: (filter: "all" | "unread") => void;
  markAllRead: () => void;
  dismiss: (id: string) => void;
  markRead: (id: string) => void;
  unreadCount: number;
  visible: AppNotification[];
  timeAgo: (minutes: number) => string;
}

const NotificationsContext = createContext<NotificationsContextType | null>(null);

export const NotificationsProvider = ({ children }: { children: React.ReactNode }) => {
  const [notifications, setNotifications] = useState<AppNotification[]>(NOTIFICATIONS);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const markAllRead = () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  const dismiss = (id: string) => setNotifications((prev) => prev.filter((n) => n.id !== id));
  const markRead = (id: string) =>
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));

  const unreadCount = notifications.filter((n) => !n.read).length;
  const visible = filter === "unread" ? notifications.filter((n) => !n.read) : notifications;

  function timeAgo(minutes: number): string {
    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes}m ago`;
    const h = Math.floor(minutes / 60);
    return `${h}h ago`;
  }

  return (
    <NotificationsContext.Provider
      value={{
        notifications,
        filter,
        setFilter,
        markAllRead,
        dismiss,
        markRead,
        unreadCount,
        visible,
        timeAgo,
      }}
    >
      {children}
    </NotificationsContext.Provider>
  );
};

export const useNotificationsContext = () => {
  const context = useContext(NotificationsContext);
  if (!context) {
    throw new Error("useNotificationsContext must be used within a NotificationsProvider");
  }
  return context;
};
