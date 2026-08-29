import type { Metadata } from "next";
import { Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { PlayerProvider } from "@/context/PlayerContext";
import { AuthModalProvider } from "@/context/AuthModalContext";
import AuthModal from "@/components/auth/AuthModal";
import { AuthProvider } from "@/context/AuthContext";
import { NotificationsProvider } from "@/context/NotificationsContext";
import Sidebar from "@/components/layout/Sidebar";
import PlayerBar from "@/components/layout/PlayerBar";
import { CreateRoomProvider } from "@/context/CreateRoomContext";
import { RoomProvider } from "@/context/RoomContext";
import { ROOMS } from "@/data/mockData";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Harmoniq",
  description: "Дипломна музична платформа: слухай, збирай плейлисти, стеж за виконавцями.",
  icons: {
    icon: [
      {
        url: "/diploma-logo.svg",
        type: "image/svg+xml",
      },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body
        className={`${manrope.variable} ${plexMono.variable} font-body bg-bg text-ink antialiased`}
      >
        <PlayerProvider>
          <AuthProvider>
            <AuthModalProvider>
              <NotificationsProvider>
                <RoomProvider>
                  <CreateRoomProvider>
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

                      <AuthModal />
                    </div>
                  </CreateRoomProvider>
                </RoomProvider>
              </NotificationsProvider>
            </AuthModalProvider>
          </AuthProvider>
        </PlayerProvider>
      </body>
    </html>
  );
}
