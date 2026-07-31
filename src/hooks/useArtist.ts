import { ArtistDTO } from "../types/ArtistTypes";
import { artistsApi } from "@/lib/api/resources";
import { useApiQuery } from "./useApiQuery";
import type { HateoasResponse } from "@/lib/api/hateoas";

export function useArtist(artistID: number) {
  const result = useApiQuery<HateoasResponse<ArtistDTO>>(
    artistID,
    () => artistsApi.getById(artistID),
    "Не вдалося завантажити профіль виконавця",
  );
  return { artist: result.data, ...result };
}
