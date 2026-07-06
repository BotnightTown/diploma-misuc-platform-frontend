import type { Metadata } from "next";
import { Fraunces, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { PlayerProvider } from "@/context/PlayerContext";
import { AuthModalProvider } from "@/context/AuthModalContext";
import Header from "@/components/Header";
import PlayerBar from "@/components/PlayerBar";
import AuthModal from "@/components/Auth/AuthModal";
import { AuthProvider } from "@/context/AuthContext";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
});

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
  title: "Кав'ярка — музична платформа",
  description:
    "Дипломна музична платформа: слухай, збирай плейлисти, стеж за виконавцями.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body
        className={`${fraunces.variable} ${manrope.variable} ${plexMono.variable} font-body bg-bg text-ink antialiased`}
      >
        <PlayerProvider>
          <AuthProvider>
            <AuthModalProvider>
              <Header />
              <main className="min-h-screen pb-28 pt-16">{children}</main>
              <PlayerBar />
              <AuthModal />
            </AuthModalProvider>
          </AuthProvider>
        </PlayerProvider>
      </body>
    </html>
  );
}
