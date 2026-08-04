"use client";

import { useFriendsContext } from "@/context/FriendsContext";
import { UserPlus } from "lucide-react";

const FriendsHeader = () => {
  const { listening, online } = useFriendsContext();
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1
          className="text-3xl font-extrabold text-white mb-1"
          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
        >
          Friends
        </h1>
        <p
          className="text-sm"
          style={{ color: "var(--muted-foreground)" }}
        >
          {online.length} online · {listening.length} listening now
        </p>
      </div>
      <button
        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white cursor-pointer"
        style={{ background: "var(--primary)" }}
      >
        <UserPlus size={15} /> Add Friend
      </button>
    </div>
  );
};

export default FriendsHeader;
