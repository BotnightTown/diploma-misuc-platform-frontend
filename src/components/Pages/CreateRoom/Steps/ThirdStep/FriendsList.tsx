"use client";

import { useCreateRoomContext } from "@/context/CreateRoomContext";
import { UserType } from "@/types/UserTypes";
import { Check, Plus } from "lucide-react";

const FriendsList = () => {
  const { currentAccent, filteredFriends, invitedFriends, toggleInvite } = useCreateRoomContext();
  return (
    <div className="flex flex-col gap-2">
      {filteredFriends.map((friend: UserType) => {
        const invited = invitedFriends.includes(String(friend.id));
        return (
          <button
            key={friend.id}
            onClick={() => toggleInvite(String(friend.id))}
            className="flex items-center gap-3 p-3 rounded-xl transition-all text-left cursor-pointer"
            style={{
              background: invited ? `${currentAccent}12` : "var(--card)",
              border: `1px solid ${invited ? currentAccent + "40" : "var(--border)"}`,
            }}
          >
            <div className="relative shrink-0">
              <img
                src={friend.avatar_url}
                alt={friend.username}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div
                className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
                style={{
                  background: "#22C55E",
                  borderColor: "var(--card)",
                }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-white">{friend.username}</div>
              <div
                className="text-xs"
                style={{ color: "var(--muted-foreground)" }}
              >
                {/* Online · {friend.isActive ? "Active now" : "Recently active"} */}
              </div>
            </div>
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-all"
              style={{
                background: invited ? currentAccent : "var(--secondary)",
                border: invited ? "none" : "1px solid var(--border)",
              }}
            >
              {invited ? (
                <Check
                  size={12}
                  className="text-white"
                />
              ) : (
                <Plus
                  size={12}
                  style={{ color: "var(--muted-foreground)" }}
                />
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};

export default FriendsList;
