import { followRel } from "@/lib/api/hateoas";
import { usersApi } from "@/lib/api/resources";
import { useApiQuery } from "./useApiQuery";
import { PlaylistSummary } from "@/types/PlaylistTypes";

interface ArtistSummary {
  id: number;
}

interface PlaylistsResponse {
  playlists: PlaylistSummary[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export function useProfile(userId: number, playlistId?: number, otherUserId?: number) {
  const result = useApiQuery(
    `${userId}:${playlistId ?? ""}:${otherUserId ?? ""}`,
    async () => {
      const profile = await usersApi.getById(userId);
      const [playlists, followedArtists, followersCount, followingCount, relationship] =
        await Promise.all([
          followRel<PlaylistsResponse>(profile._links, "playlists")
            .then((response) => response.data.playlists)
            .catch((err) => {
              console.error("Failed to load playlists:", err);
              return [];
            }),
          followRel<ArtistSummary[]>(profile._links, "followedArtists")
            .then((response) => response.data)
            .catch(() => []),
          usersApi.getFollowersCount(userId).catch(() => 0),
          usersApi.getFollowingCount(userId).catch(() => 0),
          otherUserId
            ? usersApi.getRelationship(userId, otherUserId).catch(() => null)
            : Promise.resolve(null),
        ]);
      const playlistTracksCount = playlistId
        ? await usersApi.getPlaylistTracksCount(playlistId)
        : 0;
      return {
        profile,
        playlists,
        followedArtists,
        followersCount,
        followingCount,
        playlistTracksCount,
        relationship,
      };
    },
    "Не вдалося завантажити профіль",
  );

  return {
    profile: result.data?.profile ?? null,
    playlists: result.data?.playlists ?? [],
    followedArtists: result.data?.followedArtists ?? [],
    followersCount: result.data?.followersCount ?? 0,
    followingCount: result.data?.followingCount ?? 0,
    relationship: result.data?.relationship,
    ...result,
  };
}
