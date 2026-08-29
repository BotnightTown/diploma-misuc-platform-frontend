import { usersApi } from "@/lib/api/resources";
import { useApiQuery } from "./useApiQuery";

export function useFriends(userId: number) {
  const result = useApiQuery(
    userId,
    async () => {
      const friends = await usersApi
        .getFriends(userId, 1, 100)
        .then((response) => response.data)
        .catch((err) => {
          console.error("Failed to load friends:", err);
          return [];
        });
      return { friends };
    },
    "Не вдалося завантажити профіль",
  );
  return { friends: result.data?.friends ?? [] };
}
