"use client";
import { useParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import VinylCover from "@/components/VinylCover";
import { Settings } from "lucide-react";
import { useProfile } from "@/hooks/useProfile";
import PlaylistCard from "@/components/PlaylistCard";
import ArtistCard from "@/components/ArtistCard";

export default function UserProfilePage() {
  const { userId } = useParams<{ userId: string }>();
  const { isLoading: authLoading } = useAuth();
  const { profile, error, isLoading, playlists, followedArtists } = useProfile(Number(userId));

  if (authLoading || isLoading) {
    return <ProfileSkeleton />;
  }

  if (error || !profile) {
    return <div className="mx-auto max-w-7xl px-6 py-16 text-center text-muted">{error}</div>;
  }
  return (
    <div>
      <section
        className="border-b border-border px-6 pb-10 pt-6"
        style={{ background: `linear-gradient(180deg, #6366f133 0%, transparent 65%)` }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 sm:flex-row sm:items-end">
          <VinylCover
            palette={["#6366f1", "#8b5cf6"]}
            rounded="rounded-full"
            className="h-32 w-32 shrink-0 sm:h-44 sm:w-44"
          />
          <div className="min-w-0">
            <p className="text-sm text-muted">Профіль</p>
            <h1 className="mt-1 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              {profile?.data.username}
            </h1>
            <p className="mt-2 text-sm text-muted">
              На платформі з {new Date(profile.data.created_at).toLocaleDateString("uk-UA")} ·{" "}
              {profile?.data.email}
            </p>
            <button className="mt-4 flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-muted transition-colors hover:text-ink">
              <Settings className="h-4 w-4" />
              Редагувати профіль
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <h2 className="mb-5 font-display text-2xl font-semibold tracking-tight">Ваші плейлисти</h2>
        <div className="flex gap-5 overflow-x-auto pb-2">
          {playlists.map((p) => (
            <PlaylistCard
              key={p.id}
              playlist={p as any}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8">
        <h2 className="mb-5 font-display text-2xl font-semibold tracking-tight">
          Виконавці, за якими стежите
        </h2>
        <div className="flex gap-5 overflow-x-auto pb-2">
          {followedArtists.map((a) => (
            <ArtistCard
              key={a.id}
              artist={a as any}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

function ProfileSkeleton() {
  return <div className="mx-auto max-w-7xl px-6 py-16 text-muted">Завантаження...</div>;
}
