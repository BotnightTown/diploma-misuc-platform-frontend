"use client";

import { useState } from "react";

export default function FollowButton({
  initiallyFollowing = false,
}: {
  initiallyFollowing?: boolean;
}) {
  const [isFollowing, setIsFollowing] = useState(initiallyFollowing);

  return (
    <button
      onClick={() => setIsFollowing((v) => !v)}
      className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${
        isFollowing
          ? "border border-border text-ink hover:border-live/60 hover:text-live"
          : "bg-accent text-bg hover:bg-accent-hover"
      }`}
    >
      {isFollowing ? "Ви стежите" : "Стежити"}
    </button>
  );
}
