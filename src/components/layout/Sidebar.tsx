"use client";

import { useAuthContext } from "@/context/AuthContext";
import { useEffect, useRef, useState } from "react";
import {
  Bell,
  Home,
  Library,
  LoaderCircle,
  Plus,
  Radio,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Logo } from "../ui/Logo";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useNotificationsContext } from "@/context/NotificationsContext";
import { fetchMyRooms } from "@/lib/api/rooms";
import { getApiErrorMessage } from "@/lib/api/errors";
import { getRoomCoverPreset } from "@/data/roomCovers";
import type { RoomType } from "@/types/RoomTypes";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/browse", label: "Browse", icon: Search },
  { href: "/library", label: "Library", icon: Library },
  { href: "/friends", label: "Friends", icon: Users },
  { href: "/notifications", label: "Notifications", icon: Bell },
  // { href: "/playlists", label: "Playlists", icon: ListMusic },
];

export default function Sidebar() {
  const { unreadCount: notificationCount } = useNotificationsContext();
  const pathname = usePathname();
  const { user, isLoggedIn, isLoading } = useAuthContext();
  const userId = user?.id;
  const lastFetchedUserId = useRef<number | null>(null);
  const [rooms, setRooms] = useState<
    Pick<
      RoomType,
      | "id"
      | "title"
      | "cover_url"
      | "cover_preset"
      | "is_active"
      | "max_participants"
      | "created_at"
    >[]
  >([]);
  const [roomsUserId, setRoomsUserId] = useState<number | null>(null);
  const [roomsLoading, setRoomsLoading] = useState(false);
  const [roomsError, setRoomsError] = useState<string | null>(null);
  const visibleRooms = roomsUserId === userId ? rooms : [];
  const isRoomsLoading = isLoggedIn && roomsLoading && roomsUserId !== userId;

  useEffect(() => {
    if (isLoading || !isLoggedIn || userId === undefined) {
      lastFetchedUserId.current = null;
      return;
    }
    const isRoomPath = pathname.startsWith("/room/");
    if (lastFetchedUserId.current === userId && !isRoomPath) return;

    let cancelled = false;
    setRoomsLoading(true);
    setRoomsError(null);

    fetchMyRooms()
      .then((myRooms) => {
        if (!cancelled) {
          lastFetchedUserId.current = userId;
          setRooms(myRooms);
          setRoomsUserId(userId);
          setRoomsError(null);
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) setRoomsError(getApiErrorMessage(error));
      })
      .finally(() => {
        if (!cancelled) setRoomsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isLoading, isLoggedIn, pathname, userId]);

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
      <nav className="flex-1 min-h-0 overflow-y-auto px-3 py-2 flex flex-col gap-0.5">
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

        {user?.role === "admin" && (
          <>
            <Link
              href="/admin"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 w-full text-left relative"
              style={{
                background: pathname === "/admin" ? "var(--sidebar-accent)" : "transparent",
                color:
                  pathname === "/admin" ? "var(--sidebar-primary)" : "var(--sidebar-foreground)",
              }}
            >
              <ShieldCheck
                size={18}
                className="shrink-0"
              />
              <span>Administration</span>
              {pathname === "/admin" && (
                <div
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-l-full"
                  style={{ background: "var(--primary)" }}
                />
              )}
            </Link>
          </>
        )}

        <div className="mt-4 mb-2 px-3">
          <div
            className="text-[10px] font-semibold tracking-widest uppercase"
            style={{ color: "rgba(184,188,200,0.4)" }}
          >
            Your Rooms
          </div>
        </div>

        <Link
          href={"/create-room"}
          className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-all w-full text-left cursor-pointer"
          style={{ color: "var(--sidebar-foreground)" }}
        >
          <Plus
            size={16}
            className="shrink-0"
          />
          <span>Create Room</span>
        </Link>

        <div className="flex flex-col gap-0.5">
          {isRoomsLoading && visibleRooms.length === 0 && (
            <div
              className="flex items-center gap-2 px-3 py-2 text-xs"
              style={{ color: "var(--muted-foreground)" }}
            >
              <LoaderCircle
                size={14}
                className="animate-spin"
              />
              Loading rooms…
            </div>
          )}
          {isLoggedIn && roomsError && (
            <p
              className="px-3 py-2 text-xs text-red-400"
              role="alert"
            >
              Couldn’t load your rooms: {roomsError}
            </p>
          )}
          {!isRoomsLoading && !roomsError && visibleRooms.length === 0 && (
            <p
              className="px-3 py-2 text-xs"
              style={{ color: "var(--muted-foreground)" }}
            >
              You haven’t joined any active rooms yet.
            </p>
          )}
          {visibleRooms.map((room) => {
            const active = pathname === `/room/${room.id}`;
            const preset = getRoomCoverPreset(room.cover_preset);
            return (
              <Link
                key={room.id}
                href={`/room/${room.id}`}
                title={room.title}
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-all"
                style={{
                  background: active ? "var(--sidebar-accent)" : "transparent",
                  color: active ? "var(--sidebar-primary)" : "var(--sidebar-foreground)",
                }}
              >
                <span
                  className="w-7 h-7 rounded-lg shrink-0 flex items-center justify-center bg-cover bg-center"
                  style={{
                    background: preset.value,
                    ...(room.cover_url && room.cover_url !== "default_room_cover.png"
                      ? { backgroundImage: `url("${room.cover_url}")` }
                      : {}),
                  }}
                >
                  <Radio
                    size={12}
                    className="drop-shadow"
                  />
                </span>
                <span className="truncate">{room.title}</span>
              </Link>
            );
          })}
        </div>
      </nav>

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
            href={`/profile/${user?.id}`}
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
            <Link
              href="/auth?tab=login"
              className="w-full py-2 px-3 rounded-xl text-sm font-semibold text-white transition-all duration-150 hover:bg-white/10 border border-white/10 text-center cursor-pointer"
            >
              Увійти
            </Link>
            <Link
              href="/auth?tab=register"
              className="w-full py-2 px-3 rounded-xl text-sm font-semibold text-white transition-all duration-150 shadow-md hover:opacity-90 text-center cursor-pointer"
              style={{ background: "linear-gradient(135deg, #45c270, #21CDC3)" }}
            >
              Зареєструватися
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
}
