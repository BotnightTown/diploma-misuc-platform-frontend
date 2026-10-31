import { RoomStateDTO } from "@/types/RoomTypes";
import { Crown, Shield } from "lucide-react";

const MemberRow = ({ member }: { member: RoomStateDTO["participants"][0] }) => {
  return (
    <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg hover:opacity-80 cursor-pointer transition-opacity">
      <div className="relative shrink-0">
        <img
          src={member.users.avatar_url}
          alt={member.users.username}
          className="w-7 h-7 rounded-full object-cover"
          // style={{
          //   boxShadow: member.isActive ? `0 0 0 2px ${accentColor}55` : "none",
          //   filter: member.isActive ? "none" : "grayscale(0.7) brightness(0.6)",
          // }}
        />
        <div
          className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border"
          // style={{
          //   background: member.isActive ? "#22C55E" : "#374151",
          //   borderColor: "var(--sidebar)",
          // }}
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-medium text-white truncate flex items-center gap-1">
          {member.role === "host" && (
            <Crown
              size={9}
              style={{ color: "#F59E0B" }}
              className="shrink-0"
            />
          )}
          {member.role === "co_host" && (
            <Shield
              size={9}
              style={{ color: "#FF4D8D" }}
              className="shrink-0"
            />
          )}
          {member.users.username.split(" ")[0]}
        </div>
      </div>
      {/* {member.isActive && (
        <Mic2
          size={10}
          style={{ color: "#22C55E", opacity: 0.6 }}
          className="shrink-0"
        />
      )} */}
    </div>
  );
};

export default MemberRow;
