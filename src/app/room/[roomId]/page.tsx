"use client";

import Chat from "@/components/Pages/Room/ChatQueue/Chat";
import ChatInput from "@/components/Pages/Room/ChatQueue/ChatInput";
import Queue from "@/components/Pages/Room/ChatQueue/Queue";
import Tabs from "@/components/Pages/Room/ChatQueue/Tabs";
import Members from "@/components/Pages/Room/Members/Members";
import AlbumArt from "@/components/Pages/Room/Player/AlbumArt";
import PlaybackControls from "@/components/Pages/Room/Player/PlaybackControls";
import ProgressBar from "@/components/Pages/Room/Player/ProgressBar";
import SongInfo from "@/components/Pages/Room/Player/SongInfo";
import VolumeSkip from "@/components/Pages/Room/Player/VolumeSkip";
import RoomHeader from "@/components/Pages/Room/RoomHeader";
import { useRoomContext } from "@/context/RoomContext";

const RoomPage = () => {
  const { accentColor, activeTab, loading, room, roomError } = useRoomContext();
  return (
    <div
      className="h-screen flex flex-col overflow-hidden pb-18"
      style={{ background: "var(--background)" }}
    >
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 40% at 25% 20%, ${accentColor}18 0%, transparent 70%)`,
          zIndex: 0,
        }}
      />
      {roomError && (
        <p
          className="relative z-10 px-8 py-3 text-sm text-red-400"
          role="alert"
        >
          {roomError}
        </p>
      )}
      {loading && !room && (
        <p
          className="relative z-10 px-8 py-3 text-sm text-muted-foreground"
          aria-live="polite"
        >
          Loading room…
        </p>
      )}
      <RoomHeader />
      <div className="relative z-10 flex-1 flex min-h-0">
        <div className="w-100 shrink-0 flex flex-col gap-6 p-8 overflow-y-auto">
          <AlbumArt />
          <SongInfo />
          <ProgressBar />
          <PlaybackControls />
          <VolumeSkip />
        </div>
        <div
          className="flex-1 flex flex-col min-h-0"
          style={{
            borderLeft: "1px solid var(--border)",
            borderRight: "1px solid var(--border)",
          }}
        >
          <Tabs />
          {activeTab === "chat" ? (
            <>
              <div className="flex-1 min-h-0 overflow-y-auto">
                <Chat />
              </div>
              {/* <TypingIndicator /> */}
              <ChatInput />
            </>
          ) : (
            <div className="flex-1 min-h-0 overflow-y-auto">
              <Queue />
            </div>
          )}
        </div>
        <Members />
      </div>
    </div>
  );
};

export default RoomPage;
