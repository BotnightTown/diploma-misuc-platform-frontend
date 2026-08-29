"use client";
import SectionHeading from "@/components/Pages/Profile/SectionHeading";
import { Heart, Music } from "lucide-react";
import EmptyState from "@/components/Pages/Profile/EmptyState";
import { ME, PLAYLISTS, TRACKS } from "@/data/mockData";
import ProfileHeader from "@/components/Pages/Profile/ProfileHeader";
import LikedTrack from "@/components/Pages/Profile/LikedTrack";
import PlaylistCard from "@/components/Pages/Profile/PlaylistCard";
import { useParams } from "next/navigation";
import { usePlaylist } from "@/hooks/usePlaylist";
import { useProfile } from "@/hooks/useProfile";
import { PlaylistSummary } from "@/types/PlaylistTypes";

export default function ProfilePage() {
  const { profileId } = useParams<{ profileId: string }>();
  const { playlists } = useProfile(Number(profileId));

  const likedTracks = ME.likedTrackIds.map((id) => TRACKS[id as any]).filter(Boolean);

  return (
    <div className="max-w-2xl mx-auto px-6 py-10 pb-32 flex flex-col gap-8">
      {/* ── Profile header ── */}
      <ProfileHeader userId={Number(profileId)} />

      {/* ── Public playlists ── */}
      <section>
        <SectionHeading
          icon={
            <Music
              size={14}
              style={{ color: "#7C5CFF" }}
            />
          }
        >
          Playlists
        </SectionHeading>

        {playlists.length === 0 ? (
          <EmptyState message="No public playlists yet" />
        ) : (
          <div className="flex flex-col gap-2">
            {playlists.map((pl: PlaylistSummary) => (
              <PlaylistCard
                key={pl.id}
                {...pl}
              />
            ))}
          </div>
        )}
      </section>

      {/* ── Recently liked tracks ── */}
      <section>
        <SectionHeading
          icon={
            <Heart
              size={14}
              style={{ color: "#FF4D8D" }}
            />
          }
        >
          Recently Liked
        </SectionHeading>

        {likedTracks.length === 0 ? (
          <EmptyState message="No liked tracks yet" />
        ) : (
          <div
            className="rounded-2xl overflow-hidden divide-y"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
              borderColor: "var(--border)",
            }}
          >
            {likedTracks.map((track) => (
              <LikedTrack track={track as any} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
