"use client";

import { useFriendsContext } from "@/context/FriendsContext";

const FriendsHeader = () => {
  const { friends } = useFriendsContext();
  return (
    <div className="mb-8">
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
          {friends.length} mutual follows
        </p>
      </div>
    </div>
  );
};

export default FriendsHeader;
