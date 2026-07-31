"use client";

import { useAuthModal } from "@/context/AuthModalContext";
import { useAuth } from "@/context/AuthContext";
import { Bell, Home, Plus, Search, User, Users, Waves } from "lucide-react";
import { Logo } from "../ui/Logo";
import { usePathname } from "next/navigation";
import Link from "next/link";

interface SidebarProps {
  // onNavigate: (page: Page) => void;
  // activeRoom: Room | null;
  notificationCount: number;
}

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/browse", label: "Browse", icon: Search },
  { href: "/friends", label: "Friends", icon: Users },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/profile", label: "Profile", icon: User },
];

// const links = [
//   { href: "/", label: "Головна", icon: Home },
//   { href: "/artists", label: "Виконавці", icon: Search },
//   { href: "/playlists", label: "Плейлисти", icon: Music2 },
//   { href: "/rooms", label: "Друзі", icon: Users },
// ];

export default function Sidebar({
  // onNavigate,
  // activeRoom,
  notificationCount,
}: SidebarProps) {
  const pathname = usePathname();
  const { openModal } = useAuthModal();
  const { user, isLoggedIn, isLoading } = useAuth();
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-60 flex flex-col z-30 bg-(--sidebar) border-r border-(--sidebar-border)">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 select-none">
        <div className="w-8 h-8 flex items-center justify-center shrink-0">
          <Logo />
        </div>
        <span
          className="font-extrabold text-lg tracking-tight text-white"
          // style={{ fontFamily: "var(--font-display, Plus Jakarta Sans)" }}
        >
          Harmoniq
        </span>
      </div>
      {/* Nav */}
      <nav className="flex-1 px-3 py-2 flex flex-col gap-0.5">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || (href !== "/" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 w-full text-left relative"
              style={{
                background: active ? "var(--sidebar-accent)" : "transparent",
                color: active ? "var(--sidebar-primary)" : "var(--sidebar-foreground)",
              }}
            >
              <Icon
                size={18}
                className="shrink-0"
              />
              <span>{label}</span>

              {href === "/notifications" && notificationCount > 0 && (
                <span
                  className="ml-auto w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center"
                  style={{ background: "var(--primary)", color: "white" }}
                >
                  {notificationCount}
                </span>
              )}

              {active && (
                <div
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-l-full"
                  style={{ background: "var(--primary)" }}
                />
              )}
            </Link>
          );
        })}

        <div className="mt-4 mb-2 px-3">
          <div
            className="text-[10px] font-semibold tracking-widest uppercase"
            style={{ color: "rgba(184,188,200,0.4)" }}
          >
            Your Rooms
          </div>
        </div>

        <button
          className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all w-full text-left cursor-pointer"
          style={{ color: "var(--sidebar-foreground)" }}
        >
          <Plus
            size={16}
            className="shrink-0"
          />
          <span>Create Room</span>
        </button>
      </nav>

      {/* Active room pill */}
      {/* {activeRoom && (
        <button
          onClick={() => onNavigate("room")}
          className="mx-3 mb-3 p-3 rounded-xl text-left transition-all duration-200 hover:opacity-90 glow-live"
          style={{
            background: `linear-gradient(135deg, rgba(124,92,255,0.2), var(--card))`,
            border: "1px solid rgba(124,92,255,0.3)",
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Radio
              size={12}
              style={{ color: "#22C55E" }}
            />
            <span
              className="text-[10px] font-semibold tracking-wide"
              style={{ color: "#22C55E" }}
            >
              NOW LISTENING
            </span>
          </div>
          <div className="flex items-center gap-2">
            <img
              src={activeRoom.currentSong.coverUrl}
              alt=""
              className="w-8 h-8 rounded-lg object-cover shrink-0"
            />
            <div className="min-w-0">
              <div className="text-xs font-semibold text-white truncate">
                {activeRoom.currentSong.title}
              </div>
              <div
                className="text-[10px] truncate"
                style={{ color: "var(--muted-foreground)" }}
              >
                {activeRoom.currentSong.artist}
              </div>
            </div>
            <div className="ml-auto shrink-0">
              <Equalizer color="#7C5CFF" />
            </div>
          </div>
        </button>
      )} */}

      <div className="p-4 border-t border-(--sidebar-border)">
        {isLoading ? (
          <div className="flex items-center gap-3 animate-pulse">
            <div className="w-8 h-8 rounded-full bg-white/10" />
            <div className="flex-1 space-y-1.5">
              <div className="h-3 bg-white/10 rounded w-20" />
              <div className="h-2.5 bg-white/10 rounded w-14" />
            </div>
          </div>
        ) : isLoggedIn && user ? (
          <Link
            href={`/users/${user?.id}`}
            className="flex items-center gap-3 transition-all hover:opacity-80 group"
          >
            <div className="relative shrink-0">
              <img
                src={user?.avatar_url || "default_avatar.png"}
                alt={user?.username || "User Avatar"}
                className="w-8 h-8 rounded-full object-cover"
              />
              <div
                className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2"
                style={{ background: "#22C55E", borderColor: "var(--sidebar)" }}
              />
            </div>
            <div className="min-w-0 text-left flex-1">
              <div className="text-sm font-semibold text-white truncate group-hover:text-(--primary) transition-colors">
                {user?.username || "Користувач"}
              </div>
              <div className="text-xs text-(--muted-foreground) truncate">
                @{user.username || "user"}
              </div>
            </div>
          </Link>
        ) : (
          <div className="flex flex-col gap-2">
            <button
              onClick={() => openModal("login")}
              className="w-full py-2 px-3 rounded-xl text-sm font-semibold text-white transition-all duration-150 hover:bg-white/10 border border-white/10 text-center cursor-pointer"
            >
              Увійти
            </button>
            <button
              onClick={() => openModal("register")}
              className="w-full py-2 px-3 rounded-xl text-sm font-semibold text-white transition-all duration-150 shadow-md hover:opacity-90 text-center cursor-pointer"
              style={{ background: "linear-gradient(135deg, #45c270, #21CDC3)" }}
            >
              Зареєструватися
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
