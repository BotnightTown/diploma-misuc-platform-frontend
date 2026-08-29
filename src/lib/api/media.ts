// lib/api/media.ts
const MINIO_BASE_URL = process.env.NEXT_PUBLIC_MINIO_URL ?? "http://localhost:9001/";

export function resolveAvatarUrl(avatarPath: string | undefined): string {
  if (!avatarPath) return "/default-avatar.png";
  if (avatarPath.startsWith("http")) return avatarPath; // вже повний URL
  return `${MINIO_BASE_URL}/${avatarPath.replace(/^\/+/, "")}`;
}
