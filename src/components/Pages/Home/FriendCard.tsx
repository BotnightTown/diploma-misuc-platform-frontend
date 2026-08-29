import { Member } from "@/data/mockData";

const FriendCard = (member: Member) => {
  return (
    <button
      // onClick={() => member.currentRoom && onJoinRoom(member.currentRoom)}
      className="w-55 flex items-center gap-3 px-4 py-3 rounded-xl transition-all hover:opacity-90 cursor-pointer"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <div className="relative">
        <img
          src={member.avatar}
          alt={member.name}
          className="w-9 h-9 rounded-full object-cover"
        />
        <div
          className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
          style={{ background: "#22C55E", borderColor: "var(--card)" }}
        />
      </div>
      <div className="text-left">
        <p className="text-sm font-semibold text-white">{member.name}</p>
        <p
          className="text-xs"
          style={{ color: "var(--muted-foreground)" }}
        >
          {member.currentRoom?.title ?? "In a room"}
        </p>
      </div>
    </button>
  );
};

export default FriendCard;
