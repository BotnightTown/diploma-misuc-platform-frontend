import { Member, MEMBERS } from "@/data/mockData";
import React from "react";
import FriendCard from "./FriendCard";
import { ArrowRight, UserCheck } from "lucide-react";

const FriendsRow = () => {
  const friendsListening = MEMBERS.filter((m) => m.status === "listening" && m.currentRoom);
  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h2
          className="text-sm font-bold text-white flex items-center gap-2"
          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
        >
          <UserCheck
            size={15}
            style={{ color: "var(--primary)" }}
          />
          Friends Listening Now
        </h2>
        <button
          className="text-xs flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
          style={{ color: "var(--muted-foreground)" }}
        >
          See all <ArrowRight size={11} />
        </button>
      </div>
      <div className="flex flex-row gap-3">
        {friendsListening.map((member: Member) => (
          <FriendCard
            key={member.id}
            {...member}
          />
        ))}
      </div>
    </section>
  );
};

export default FriendsRow;
