import { useNotificationsContext } from "@/context/NotificationsContext";
import { Heart, MessageSquare, Radio, Trash2, UserPlus, Users } from "lucide-react";

const ICON_MAP = {
  room_invite: { icon: Radio, color: "#21CDC3", bg: "rgba(33,205,195,0.15)" },
  friend_request: { icon: UserPlus, color: "#FF4D8D", bg: "rgba(255,77,141,0.15)" },
  mention: { icon: MessageSquare, color: "#F59E0B", bg: "rgba(245,158,11,0.15)" },
  reaction: { icon: Heart, color: "#FF4D8D", bg: "rgba(255,77,141,0.15)" },
  new_follower: { icon: Users, color: "#22C55E", bg: "rgba(34,197,94,0.15)" },
};

type NotificationType = keyof typeof ICON_MAP;

interface Notification {
  id: string | number;
  type: NotificationType;
  read: boolean;
  fromUser: {
    avatar: string;
    name: string;
  };
  content: string;
  roomName?: string;
  minutesAgo: number;
}

const NotificationCard = (notification: Notification) => {
  const { icon: Icon, color, bg } = ICON_MAP[notification.type];
  const { markRead, timeAgo, dismiss } = useNotificationsContext();
  return (
    <div
      key={notification.id}
      className="flex items-start gap-4 p-4 rounded-xl group transition-all"
      style={{
        background: notification.read ? "var(--card)" : "rgba(33,205,195,0.07)",
        border: notification.read ? "1px solid var(--border)" : "1px solid rgba(33,205,195,0.2)",
      }}
      // onClick={() => markRead(String(notification.id))}
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: bg }}
      >
        <Icon
          size={16}
          style={{ color }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <img
            src={notification.fromUser.avatar}
            alt=""
            className="w-5 h-5 rounded-full object-cover"
          />
          <span className="text-sm font-semibold text-white">{notification.fromUser.name}</span>
          <span
            className="text-sm"
            style={{ color: "var(--muted-foreground)" }}
          >
            {notification.content}
          </span>
          {notification.roomName && (
            <span
              className="text-sm font-semibold"
              style={{ color: "#21CDC3" }}
            >
              {notification.roomName}
            </span>
          )}
        </div>
        <div
          className="text-xs"
          style={{ color: "var(--muted-foreground)" }}
        >
          {timeAgo(notification.minutesAgo)}
        </div>
        {notification.type === "room_invite" && (
          <div className="flex gap-2 mt-3">
            <button
              className="px-3 py-1 rounded-full text-xs font-semibold text-white cursor-pointer"
              style={{ background: "var(--primary)" }}
            >
              Join Room
            </button>
            <button
              className="px-3 py-1 rounded-full text-xs font-semibold cursor-pointer"
              style={{ background: "var(--secondary)", color: "var(--muted-foreground)" }}
            >
              Decline
            </button>
          </div>
        )}
        {notification.type === "friend_request" && (
          <div className="flex gap-2 mt-3">
            <button
              className="px-3 py-1 rounded-full text-xs font-semibold text-white cursor-pointer"
              style={{ background: "#FF4D8D" }}
            >
              Accept
            </button>
            <button
              className="px-3 py-1 rounded-full text-xs font-semibold cursor-pointer"
              style={{ background: "var(--secondary)", color: "var(--muted-foreground)" }}
            >
              Ignore
            </button>
          </div>
        )}
      </div>
      <div className="flex flex-col items-end gap-2 shrink-0">
        {!notification.read && (
          <div
            className="w-2 h-2 rounded-full"
            style={{ background: "var(--primary)" }}
          />
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            dismiss(String(notification.id));
          }}
          className="opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Trash2
            size={13}
            className="hover:text-red-400 transition-colors cursor-pointer"
            style={{ color: "var(--muted-foreground)" }}
          />
        </button>
      </div>
    </div>
  );
};

export default NotificationCard;
