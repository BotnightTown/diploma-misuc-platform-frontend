import { useNotificationsContext } from "@/context/NotificationsContext";

const NotificationsFilter = () => {
  const { setFilter, filter, notifications, unreadCount } = useNotificationsContext();
  return (
    <div
      className="flex gap-1 mb-6 p-1 rounded-xl w-fit"
      style={{ background: "var(--secondary)" }}
    >
      {(["all", "unread"] as const).map((f) => (
        <button
          key={f}
          onClick={() => setFilter(f)}
          className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all capitalize cursor-pointer"
          style={{
            background: filter === f ? "var(--card)" : "transparent",
            color: filter === f ? "white" : "var(--muted-foreground)",
          }}
        >
          {f === "all" ? `All (${notifications.length})` : `Unread (${unreadCount})`}
        </button>
      ))}
    </div>
  );
};

export default NotificationsFilter;
