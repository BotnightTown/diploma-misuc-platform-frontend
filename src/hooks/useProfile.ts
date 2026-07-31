import { followRel } from "@/lib/api/hateoas";
import { usersApi } from "@/lib/api/resources";
import { useApiQuery } from "./useApiQuery";

interface PlaylistSummary {
  id: number;
}
interface ArtistSummary {
  id: number;
}

export function useProfile(userId: number) {
  const result = useApiQuery(
    userId,
    async () => {
      const profile = await usersApi.getById(userId);
      const [playlists, followedArtists] = await Promise.all([
        followRel<PlaylistSummary[]>(profile._links, "playlists")
          .then((response) => response.data)
          .catch(() => []),
        followRel<ArtistSummary[]>(profile._links, "followedArtists")
          .then((response) => response.data)
          .catch(() => []),
      ]);
      return { profile, playlists, followedArtists };
    },
    "Не вдалося завантажити профіль",
  );

  return {
    profile: result.data?.profile ?? null,
    playlists: result.data?.playlists ?? [],
    followedArtists: result.data?.followedArtists ?? [],
    ...result,
  };
}
