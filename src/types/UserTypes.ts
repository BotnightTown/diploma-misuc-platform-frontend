export interface UserType {
  id: number;
  username: string;
  email: string;
  bio: string | null;
  avatar_url: string;
  role: "listener" | "moderator" | "admin";
  created_at: Date;
  updated_at: Date;
  is_verified: boolean;
}

export type PublicUserType = Pick<UserType, "id" | "username" | "email" | "avatar_url">;

export interface AuthContextType {
  user: UserType | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  login: (accessToken: string, user: UserType, remember: boolean) => void;
  logout: () => Promise<void>;
}

export interface Member {
  id: string;
  name: string;
  avatar: string;
  isHost: boolean;
  isModerator: boolean;
  isActive: boolean;
  joinedAt: number;
}

// ─── Request DTOs ────────────────────────────────────────────────────────────
// Mirrors backend Zod schemas exactly (field names, optionality, nullability)
// so request bodies serialize without extra mapping on the frontend.

export interface UpdateUsernameRequest {
  username: string;
}

export interface UpdateBioRequest {
  bio: string | null;
}

export interface ChangePasswordRequest {
  old_password: string;
  new_password: string;
}

export interface ChangeEmailRequest {
  password: string;
  new_email: string;
}

export interface FollowRequest {
  followingId: number;
}

// ─── Domain enums ────────────────────────────────────────────────────────────

export type UserRole = "listener" | "moderator" | "admin";

// ─── Response DTOs ───────────────────────────────────────────────────────────
// Split public vs. "me" shape: /users/:id never exposes email/role/is_verified,
// /users/me does. Keeps the same distinction the backend controller enforces
// via `authorizeSelf`.

export interface PublicUserDTO {
  id: number;
  username: string;
  avatarUrl: string;
  bio: string | null;
  createdAt: string; // ISO date string — format as "memberSince" on the frontend
  // Derived — not columns, computed server-side per request context:
  followerCount: number;
  followingCount: number;
  isFollowedByMe: boolean; // only meaningful when caller is authenticated
}

export interface MeDTO extends PublicUserDTO {
  email: string;
  role: UserRole;
  isVerified: boolean;
  updatedAt: string;
}

// ─── Action responses ────────────────────────────────────────────────────────

export interface FollowResponse {
  followerId: number;
  followingId: number;
  createdAt: string;
}

export interface ChangeEmailResponse {
  email: string;
  // Common pattern after email change: force re-verification
  isVerified: false;
}

// Password/username/bio updates typically return the updated MeDTO (or a slice
// of it) rather than a bespoke shape — reuse MeDTO / PublicUserDTO above
// instead of declaring separate response types per endpoint.

export interface ContextUser {
  id: number;
  username: string;
  avatarUrl: string;
  role: UserRole;
}

export interface RelationshipType {
  isFollowing: boolean;
  isFollowedBy: boolean;
  areFriends: boolean;
}
