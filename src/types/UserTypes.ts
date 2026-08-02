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

export type PublicUser = Pick<UserType, "id" | "username" | "email" | "avatar_url">;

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
