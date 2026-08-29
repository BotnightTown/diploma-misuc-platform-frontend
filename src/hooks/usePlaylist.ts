import { playlistsApi } from "@/lib/api/resources";
import { useApiQuery } from "./useApiQuery";

export function usePlaylist(playlistId?: number) {
  const result = useApiQuery(
    playlistId,
    async () => {
      // const playlist = await playlistsApi.getById(playlistId);
      const playlistTracksCount = playlistId
        ? await playlistsApi.getPlaylistTracksCount(playlistId)
        : 0;
      return { playlistTracksCount };
    },
    "Не вдалося завантажити плейлист",
  );
  return {
    playlistTracksCount: result.data?.playlistTracksCount ?? 0,
  };
}
