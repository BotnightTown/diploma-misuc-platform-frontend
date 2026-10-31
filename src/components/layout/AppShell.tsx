"use client";

import { ReactNode, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ROOMS } from "@/data/mockData";
import { useAuthContext } from "@/context/AuthContext";
import Sidebar from "./Sidebar";
import PlayerBar from "./PlayerBar";

export default function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { isLoggedIn, isLoading } = useAuthContext();

  useEffect(() => {
    if (!isLoading && !isLoggedIn && pathname !== "/auth") {
      router.replace("/auth");
    }
  }, [isLoading, isLoggedIn, pathname, router]);

  if (pathname === "/auth") return children;
  if (isLoading || !isLoggedIn) {
    return (
      <div
        className="min-h-screen bg-bg"
        aria-busy="true"
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      <div className="flex-1 flex min-h-0">
        <Sidebar />
        <main className="flex-1 min-h-0 overflow-hidden md:ml-60">{children}</main>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-50 md:ml-60">
        <PlayerBar
          room={ROOMS[0]}
          isPlaying={false}
        />
      </div>
    </div>
  );
}
