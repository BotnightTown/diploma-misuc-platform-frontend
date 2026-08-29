"use client";
import Stat from "./Stat";
import { useProfile } from "@/hooks/useProfile";
import { resolveAvatarUrl } from "@/lib/api/media";
import { formatDateShort } from "@/lib/format";

const ProfileHeader = ({ userId }: { userId: number }) => {
  const { profile, followersCount, followingCount } = useProfile(Number(userId));

  return (
    <div
      className="rounded-2xl p-7 relative overflow-hidden"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 0% 0%, rgba(124,92,255,0.1) 0%, transparent 65%)",
        }}
      />
      <div className="relative flex items-start gap-5">
        <img
          src={resolveAvatarUrl(profile?.data.avatar_url)}
          alt={profile?.data.username}
          className="w-20 h-20 rounded-2xl object-cover shrink-0"
          style={{ boxShadow: "0 0 0 2px rgba(124,92,255,0.35)" }}
        />
        <div className="flex-1 min-w-0">
          <h1
            className="text-xl font-extrabold text-white mb-0.5"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            {profile?.data.username}
          </h1>
          <p
            className="text-sm mb-2"
            style={{ color: "var(--muted-foreground)" }}
          >
            @{profile?.data.username?.toLocaleLowerCase()} · Member since{" "}
            {formatDateShort(profile?.data.created_at)}
          </p>
          <p
            className="text-sm leading-relaxed"
            style={{ color: "rgba(255,255,255,0.72)", maxWidth: "38ch" }}
          >
            {profile?.data.bio}
          </p>
        </div>
        <button
          className="px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all hover:opacity-80 cursor-pointer"
          style={{
            background: "var(--secondary)",
            color: "var(--muted-foreground)",
            border: "1px solid var(--border)",
          }}
        >
          Edit Profile
        </button>
      </div>

      {/* Follower / following counts */}
      <div
        className="relative mt-5 pt-5 flex gap-6"
        style={{ borderTop: "1px solid var(--border)" }}
      >
        <Stat
          value={followersCount}
          label="Followers"
        />
        <Stat
          value={followingCount}
          label="Following"
        />
      </div>
    </div>
  );
};

export default ProfileHeader;
