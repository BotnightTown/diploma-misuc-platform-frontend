"use client";

import { Check } from "lucide-react";
import NotificationCard from "@/components/Pages/Notifications/NotificationCard";
import NotificationsFilter from "@/components/Pages/Notifications/NotificationsFilter";
import { useNotificationsContext } from "@/context/NotificationsContext";

export default function NotificationsPage() {
  const { unreadCount, markAllRead, visible } = useNotificationsContext();
  return <div className="max-w-2xl px-8 py-8 pb-32"><div className="mb-8 flex items-center justify-between"><div><h1 className="text-3xl font-extrabold">Сповіщення</h1><p className="text-sm text-muted">{unreadCount} непрочитаних</p></div><button onClick={markAllRead} className="flex items-center gap-2 rounded-xl bg-surface-2 px-3 py-2 text-sm"><Check size={15}/>Прочитати всі</button></div><NotificationsFilter/><div className="flex flex-col gap-2">{visible.map((notification) => <NotificationCard key={notification.id} {...notification}/>)}</div></div>;
}
