"use client";

import { useState } from "react";
import { usersApi } from "@/lib/api/resources";
import { useAuthContext } from "@/context/AuthContext";
import { getApiErrorMessage } from "@/lib/api/errors";

export default function FollowButton({
  userId,
  initiallyFollowing = false,
}: {
  userId: number;
  initiallyFollowing?: boolean;
}) {
  const { user } = useAuthContext();
  const [isFollowing, setIsFollowing] = useState(initiallyFollowing);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleFollow = async () => {
    if (!user || pending) return;
    setPending(true);
    setError(null);
    try {
      if (isFollowing) {
        await usersApi.unfollow(user.id, userId);
        setIsFollowing(false);
      } else {
        await usersApi.follow(user.id, userId);
        setIsFollowing(true);
      }
    } catch (cause: unknown) {
      setError(getApiErrorMessage(cause));
    } finally {
      setPending(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => void toggleFollow()}
        disabled={!user || pending}
        className={`rounded-full px-5 py-2 text-sm font-medium transition-colors disabled:opacity-50 ${
          isFollowing
            ? "border border-border text-ink hover:border-live/60 hover:text-live"
            : "bg-accent text-bg hover:bg-accent-hover"
        }`}
      >
        {pending ? "Зачекайте…" : isFollowing ? "Ви стежите" : "Стежити"}
      </button>
      {error && <p className="mt-2 text-xs text-red-400" role="alert">{error}</p>}
    </div>
  );
}
