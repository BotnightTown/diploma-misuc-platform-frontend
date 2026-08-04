import type { Metadata } from "next";
import { Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { PlayerProvider } from "@/context/PlayerContext";
import { AuthModalProvider } from "@/context/AuthModalContext";
import AuthModal from "@/components/Auth/AuthModal";
import { AuthProvider } from "@/context/AuthContext";
import { NotificationsProvider } from "@/context/NotificationsContext";
import Sidebar from "@/components/layout/Sidebar";
import PlayerBar from "@/components/layout/PlayerBar";
import { CreateRoomProvider } from "@/context/CreateRoomContext";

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
  const activeRoom = false;
  return (
    <html lang="uk">
      <body
        className={`${manrope.variable} ${plexMono.variable} font-body bg-bg text-ink antialiased`}
      >
        <PlayerProvider>
          <AuthProvider>
            <AuthModalProvider>
              <NotificationsProvider>
                <CreateRoomProvider>
                  <main
                    className="flex-1 overflow-y-auto"
                    style={{ minHeight: "100vh", paddingBottom: activeRoom ? "80px" : "0" }}
                  >
                    <Sidebar />
                    <main className="min-h-screen pb-28 pt-16 md:ml-60 md:pt-0">{children}</main>
                    <PlayerBar />
                    <AuthModal />
                  </main>{" "}
                </CreateRoomProvider>
              </NotificationsProvider>
            </AuthModalProvider>
          </AuthProvider>
        </PlayerProvider>
      </body>
    </html>
  );
}
