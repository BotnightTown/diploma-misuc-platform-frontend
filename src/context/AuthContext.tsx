"use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { authApi } from "@/lib/api/auth";
import { AuthContextType, UserType } from "@/types/UserTypes";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserType | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function checkSession() {
      if (!authApi.hasSession()) {
        setIsLoading(false);
        return;
      }
      try {
        const response = await authApi.me();
        setUser(response.data);
      } catch (err) {
        console.error("Помилка валідації сесії:", err);
        authApi.clearSession();
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    }
    checkSession();
  }, []);

  const login = (accessToken: string, userData: UserType, remember: boolean) => {
    authApi.persistSession(accessToken, remember);
    setUser(userData);
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (err) {
      console.error("Помилка при виході:", err);
    } finally {
      authApi.clearSession();
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
