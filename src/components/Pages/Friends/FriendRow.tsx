import Link from "next/link";
import type { Friend } from "@/context/FriendsContext";

export function FriendRow({ friend }: { friend: Friend }) {
  return (
    <Link
      href={`/profile/${friend.id}`}
      className="flex items-center gap-4 p-4 rounded-xl transition-all hover:opacity-90"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <img src={friend.avatar} alt="" className="h-11 w-11 rounded-full object-cover" />
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-white">{friend.name}</div>
        <p className="text-xs text-muted-foreground">View profile</p>
      </div>
    </Link>
  );
}
