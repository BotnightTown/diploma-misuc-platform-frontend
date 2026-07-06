export interface User {
  id: number;
  username: string;
  email: string;
  avatar_url: string;
  bio: string | null;
  role: string;
  created_at: string;
  updated_at: string;
  is_verified: boolean;
}

export interface User {
  id: number;
  username: string;
  email: string;
  avatar_url: string;
  bio: string | null;
  role: string;
  created_at: string;
  updated_at: string;
  is_verified: boolean;
}

export interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  login: (accessToken: string, user: User, remember: boolean) => void;
  logout: () => Promise<void>;
}
