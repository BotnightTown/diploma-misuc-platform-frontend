"use client";
import Stat from "./Stat";
import { useProfile } from "@/hooks/useProfile";
import { resolveAvatarUrl } from "@/lib/api/media";
import { formatDateShort } from "@/lib/format";
import { useAuthContext } from "@/context/AuthContext";
import FollowButton from "@/components/buttons/FollowButton";
import { useState } from "react";
import { apiClient } from "@/lib/api/client";
import { getApiErrorMessage } from "@/lib/api/errors";

const ProfileHeader = ({ userId }: { userId: number }) => {
  const { user } = useAuthContext();
  const { profile, followersCount, followingCount, relationship, reload } = useProfile(
    Number(userId),
    undefined,
    user?.id,
  );
  const [editing, setEditing] = useState(false);
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  const saveProfile = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user || saving) return;
    setSaving(true);
    setEditError(null);
    try {
      const currentUsername = profile?.data.username ?? "";
      const currentBio = profile?.data.bio ?? "";
      if (username.trim() && username.trim() !== currentUsername) {
        await apiClient.patch(`/api/users/${user.id}/username`, {
          username: username.trim(),
        });
      }
      if (bio !== currentBio) {
        await apiClient.patch(`/api/users/${user.id}/bio`, { bio: bio || null });
      }
      await reload();
      setEditing(false);
    } catch (cause: unknown) {
      setEditError(getApiErrorMessage(cause));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="rounded-2xl p-7 relative overflow-hidden"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 0% 0%, rgba(33,205,195,0.1) 0%, transparent 65%)",
        }}
      />
      <div className="relative flex items-start gap-5">
        <img
          src={resolveAvatarUrl(profile?.data.avatar_url)}
          alt={profile?.data.username}
          className="w-20 h-20 rounded-2xl object-cover shrink-0"
          style={{ boxShadow: "0 0 0 2px rgba(33,205,195,0.35)" }}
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
        {user?.id === userId ? (
          <button
            type="button"
            onClick={() => {
              setUsername(profile?.data.username ?? "");
              setBio(profile?.data.bio ?? "");
              setEditError(null);
              setEditing(true);
            }}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all hover:opacity-80 cursor-pointer"
            style={{
              background: "var(--secondary)",
              color: "var(--muted-foreground)",
              border: "1px solid var(--border)",
            }}
          >
            Edit Profile
          </button>
        ) : (
          <FollowButton
            key={String(relationship?.data.isFollowedBy ?? false)}
            userId={userId}
            initiallyFollowing={relationship?.data.isFollowedBy ?? false}
          />
        )}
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
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <form
            onSubmit={saveProfile}
            className="w-full max-w-md rounded-2xl p-6"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}
          >
            <h2 className="mb-5 text-lg font-bold text-white">Edit profile</h2>
            <label className="mb-4 block text-sm text-muted-foreground">
              Username
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
                minLength={1}
                className="mt-1 w-full rounded-lg border border-border bg-secondary px-3 py-2 text-white outline-none"
              />
            </label>
            <label className="mb-4 block text-sm text-muted-foreground">
              Bio
              <textarea
                value={bio}
                onChange={(event) => setBio(event.target.value)}
                rows={4}
                className="mt-1 w-full resize-none rounded-lg border border-border bg-secondary px-3 py-2 text-white outline-none"
              />
            </label>
            {editError && <p className="mb-4 text-sm text-red-400" role="alert">{editError}</p>}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(false)}
                disabled={saving}
                className="rounded-lg px-4 py-2 text-sm text-muted-foreground"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="rounded-lg px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                style={{ background: "var(--primary)" }}
              >
                {saving ? "Saving…" : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ProfileHeader;
