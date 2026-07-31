import { PlaylistDTO } from "@/types/PlaylistTypes";
import { TrackDTO } from "@/types/TrackTypes";
import { playlistsApi } from "@/lib/api/resources";
import { useApiQuery } from "./useApiQuery";
import type { HateoasResponse } from "@/lib/api/hateoas";

export function usePlaylist(playlistID: number) {
  const result = useApiQuery<{
    playlist: HateoasResponse<PlaylistDTO>;
    playlistTracks: HateoasResponse<TrackDTO[]>;
  }>(
    playlistID,
    async () => {
      const playlist = await playlistsApi.getById(playlistID);
      const playlistTracks = await playlistsApi.getTracks(playlist);
      return { playlist, playlistTracks };
    },
    "Не вдалося завантажити плейлист",
  );
  return {
    playlist: result.data?.playlist ?? null,
    playlistTracks: result.data?.playlistTracks ?? null,
    ...result,
  };
}
