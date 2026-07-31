import { TrackDTO } from "@/types/TrackTypes";
import { tracksApi } from "@/lib/api/resources";
import { useApiQuery } from "./useApiQuery";
import type { HateoasResponse } from "@/lib/api/hateoas";

export function useTracks(trackId: number) {
  const result = useApiQuery<HateoasResponse<TrackDTO>>(
    trackId,
    () => tracksApi.getById(trackId),
    "Не вдалося завантажити трек",
  );
  return { track: result.data, ...result };
}
