import type { Metadata } from "next";
import { Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { PlayerProvider } from "@/context/PlayerContext";
import { AuthProvider } from "@/context/AuthContext";
import { NotificationsProvider } from "@/context/NotificationsContext";
import { CreateRoomProvider } from "@/context/CreateRoomContext";
import { RoomProvider } from "@/context/RoomContext";
import AppShell from "@/components/layout/AppShell";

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
            <NotificationsProvider>
              <RoomProvider>
                <CreateRoomProvider>
                  <AppShell>{children}</AppShell>
                </CreateRoomProvider>
              </RoomProvider>
            </NotificationsProvider>
          </AuthProvider>
        </PlayerProvider>
      </body>
    </html>
  );
}
