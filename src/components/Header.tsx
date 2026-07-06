"use client";

import Link from "next/link";
import { Search, User as UserIcon, PlusCircle, Radio } from "lucide-react";
import { useAuthModal } from "@/context/AuthModalContext";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const { openModal } = useAuthModal();
  const { user, isLoggedIn, isLoading } = useAuth();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/80 bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-6">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="font-display text-lg font-semibold tracking-tight">
            Кав&apos;ярка
          </span>
        </Link>

        <nav className="hidden items-center gap-5 text-sm text-muted md:flex">
          <Link
            href="/rooms"
            className="flex items-center gap-1.5 transition-colors hover:text-ink"
          >
            Кімнати
          </Link>
          <Link href="/artist/a1" className="transition-colors hover:text-ink">
            Виконавці
          </Link>
          <Link
            href="/playlist/p1"
            className="transition-colors hover:text-ink"
          >
            Плейлисти
          </Link>
        </nav>

        <div className="relative ml-auto w-full max-w-sm hidden sm:block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input
            type="text"
            placeholder="Пошук кімнат, треків, авторів..."
            className="w-full rounded-full border border-border bg-surface py-2 pl-9 pr-4 text-sm text-ink placeholder:text-faint focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>

        <div className="flex items-center gap-3 ml-auto sm:ml-0">
          {isLoading ? (
            // Поки йде checkSession() — нічого не блимає "Увійти"
            <div className="h-9 w-24" />
          ) : isLoggedIn ? (
            <>
              <Link
                href="/rooms/create"
                className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium transition-colors hover:border-accent/60 hover:text-ink"
              >
                <PlusCircle className="h-4 w-4 text-accent" />
                <span className="hidden md:inline">Створити кімнату</span>
              </Link>
              <Link
                href="/profile"
                className="flex shrink-0 items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-sm transition-colors hover:border-accent/60"
              >
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-semibold text-white"
                  style={{
                    background: "linear-gradient(135deg, #2C2730, #E3A857)",
                  }}
                >
                  {user?.username?.slice(0, 2).toUpperCase() ?? "??"}
                </span>
                <span className="hidden sm:inline">
                  {user?.username ?? "Профіль"}
                </span>
              </Link>
            </>
          ) : (
            <div className="flex shrink-0 items-center gap-2">
              <button
                onClick={() => openModal("login")}
                className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:text-ink cursor-pointer"
              >
                Увійти
              </button>
              <button
                onClick={() => openModal("register")}
                className="flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent-hover cursor-pointer"
              >
                <UserIcon className="h-4 w-4" />
                Реєстрація
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
