"use client";

import { createContext, useContext, useMemo, useState, ReactNode } from "react";

export type AuthTab = "login" | "register";

interface AuthModalContextValue {
  isOpen: boolean;
  tab: AuthTab;
  openModal: (tab?: AuthTab) => void;
  closeModal: () => void;
  setTab: (tab: AuthTab) => void;
}

const AuthModalContext = createContext<AuthModalContextValue | null>(null);

export function AuthModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [tab, setTab] = useState<AuthTab>("login");

  const value = useMemo<AuthModalContextValue>(
    () => ({
      isOpen,
      tab,
      openModal: (t) => {
        if (t) setTab(t);
        setIsOpen(true);
      },
      closeModal: () => setIsOpen(false),
      setTab,
    }),
    [isOpen, tab],
  );

  return <AuthModalContext.Provider value={value}>{children}</AuthModalContext.Provider>;
}

export function useAuthModal() {
  const ctx = useContext(AuthModalContext);
  if (!ctx) throw new Error("useAuthModal must be used within AuthModalProvider");
  return ctx;
}
