"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  apiClient,
  HateoasResponse,
  getAccessToken,
  setAccessToken,
  clearAccessToken,
} from "@/lib/hateoas";
import { AuthContextType, User } from "@/types/UserTypes";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function checkSession() {
      const token = getAccessToken();
      if (!token) {
        setIsLoading(false);
        return;
      }
      try {
        const response =
          await apiClient.get<HateoasResponse<User>>("/api/auth/me");
        setUser(response.data.data);
      } catch (err) {
        console.error("Помилка валідації сесії:", err);
        clearAccessToken();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }
    checkSession();
  }, []);

  const login = (accessToken: string, userData: User, remember: boolean) => {
    setAccessToken(accessToken, remember);
    setUser(userData);
  };

  const logout = async () => {
    const accessToken = getAccessToken();
    try {
      if (accessToken) {
        // logoutSchema на бекенді вимагає access_token у body;
        // refresh_token йде автоматично як httpOnly cookie (withCredentials: true)
        await apiClient.post("/api/auth/logout", { access_token: accessToken });
      }
    } catch (err) {
      // Best-effort: навіть якщо бекенд-запит впав (наприклад, токен вже
      // протух і його все одно нема сенсу відкликати), все одно чистимо
      // локальну сесію, щоб юзер не лишався "залогіненим" на клієнті
      console.error("Помилка при виході:", err);
    } finally {
      clearAccessToken();
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, isLoggedIn: !!user, isLoading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
