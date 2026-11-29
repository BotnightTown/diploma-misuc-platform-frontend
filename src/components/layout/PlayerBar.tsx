"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { usePlayer } from "@/context/PlayerContext";
import { useRoomContext } from "@/context/RoomContext";
import { getRoomCoverPreset } from "@/data/roomCovers";
import { formatDuration } from "@/lib/formatDuration";

export default function PlayerBar() {
  const router = useRouter();
  const {
    room,
    isPlaying: roomIsPlaying,
    elapsed: roomElapsed,
    volume,
    setVolume,
    socketConnected,
    socketError,
    roomError,
    resumePlayback,
    pausePlayback,
    seekPlayback,
    canSkipCurrentTrack,
    skipCurrentTrack,
    isHost,
    playNext,
  } = useRoomContext();
  const {
    currentTrack: localTrack,
    isActive: localIsActive,
    isPlaying: localIsPlaying,
    currentTime: localElapsed,
    duration: localDuration,
    togglePlay: toggleLocalPlayback,
    pause: pauseLocalPlayback,
    deactivate: deactivateLocalPlayback,
    seek: seekLocalPlayback,
    syncTime,
    setDuration,
  } = usePlayer();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [seekDraft, setSeekDraft] = useState<number | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);
  const roomTrack = room?.playback?.track;
  const roomTrackId = roomTrack?.id;
  const roomTrackIdRef = useRef(roomTrackId);
  const isLocalPlayback = !!localTrack && (localIsActive || !roomTrack);
  const track = isLocalPlayback ? localTrack : roomTrack;
  const hasTrack = !!track;
  const trackIsPlaying = isLocalPlayback ? localIsPlaying : roomIsPlaying;
  const duration = isLocalPlayback
    ? localDuration || localTrack.duration_seconds
    : (roomTrack?.duration_seconds ?? 0);
  const elapsed = isLocalPlayback ? localElapsed : roomElapsed;
  const displayedElapsed = seekDraft ?? Math.min(elapsed, duration);
  const trackTitle = track?.title ?? "Nothing playing";
  const artistName = isLocalPlayback
    ? localTrack.artist
    : (roomTrack?.artists.name ?? room?.room.title ?? "");
  const coverUrl = isLocalPlayback ? localTrack.cover_url : (roomTrack?.albums.cover_url ?? null);
  const roomCoverPreset = getRoomCoverPreset(room?.room.cover_preset);

  useEffect(() => {
    if (roomTrackIdRef.current !== roomTrackId && roomTrackId !== undefined) {
      deactivateLocalPlayback();
    }
    roomTrackIdRef.current = roomTrackId;
  }, [roomTrackId, deactivateLocalPlayback]);

  useEffect(() => {
    if (roomIsPlaying && localIsActive && !localIsPlaying) {
      deactivateLocalPlayback();
    }
  }, [roomIsPlaying, localIsActive, localIsPlaying, deactivateLocalPlayback]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !track?.id || !track.audio_url) {
      audio?.pause();
      return;
    }

    audio.volume = volume;
    if (isLocalPlayback) {
      if (roomIsPlaying) pausePlayback();
      if (Math.abs(audio.currentTime - localElapsed) > 1) audio.currentTime = localElapsed;
      if (localIsPlaying && audio.paused && !audioError) {
        void audio.play().catch(() => {
          setAudioError("Your browser blocked audio playback. Press Play to try again.");
          pauseLocalPlayback();
        });
      } else if (!localIsPlaying && !audio.paused) {
        audio.pause();
      }
      return;
    }

    if (Math.abs(audio.currentTime - roomElapsed) > 2) audio.currentTime = roomElapsed;
    if (roomIsPlaying && audio.paused && !audioError) {
      void audio.play().catch(() => {
        setAudioError("Your browser blocked audio playback. Press Play to try again.");
      });
    } else if (!roomIsPlaying && !audio.paused) {
      audio.pause();
    }
  }, [
    track?.id,
    track?.audio_url,
    isLocalPlayback,
    localElapsed,
    localIsPlaying,
    roomElapsed,
    roomIsPlaying,
    volume,
    audioError,
    pausePlayback,
    pauseLocalPlayback,
  ]);

  if (!room && !localTrack) return null;

  const commitSeek = () => {
    if (seekDraft === null) return;
    if (isLocalPlayback) {
      seekLocalPlayback(seekDraft);
      if (audioRef.current) audioRef.current.currentTime = seekDraft;
    } else if (!seekPlayback(seekDraft)) {
      setAudioError("The room connection is not ready yet.");
    }
    setSeekDraft(null);
  };

  const togglePlayback = () => {
    if (!hasTrack) return;
    setAudioError(null);
    if (isLocalPlayback) {
      toggleLocalPlayback();
      return;
    }
    if (roomIsPlaying) {
      pausePlayback();
      audioRef.current?.pause();
      return;
    }
    if (!resumePlayback()) {
      setAudioError("The room connection is not ready yet.");
      return;
    }
    void audioRef.current?.play().catch(() => {
      setAudioError("Your browser blocked audio playback. Press Play to try again.");
    });
  };

  const restartTrack = () => {
    setAudioError(null);
    if (isLocalPlayback) {
      seekLocalPlayback(0);
      if (audioRef.current) audioRef.current.currentTime = 0;
      return;
    }
    if (!seekPlayback(0)) setAudioError("The room connection is not ready yet.");
    else setAudioError(null);
  };

  const skipTrack = () => {
    if (!skipCurrentTrack()) setAudioError("This room does not allow skipping this track.");
    else setAudioError(null);
  };

  return (
    <div
      className="relative flex shrink-0 items-center gap-4 px-6 py-3"
      style={{
        background: "rgba(15,17,23,0.96)",
        backdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(33,205,195,0.2)",
      }}
    >
      <audio
        ref={audioRef}
        src={track?.audio_url ?? undefined}
        preload="metadata"
        onLoadedMetadata={() => {
          const audio = audioRef.current;
          if (!audio) return;
          setAudioError(null);
          audio.volume = volume;
          if (isLocalPlayback) {
            setDuration(audio.duration);
            audio.currentTime = Math.min(localElapsed, audio.duration);
          } else {
            audio.currentTime = Math.min(roomElapsed, duration);
          }
        }}
        onTimeUpdate={() => {
          const audio = audioRef.current;
          if (audio && isLocalPlayback) syncTime(audio.currentTime);
        }}
        onError={() => setAudioError("Could not load this track's audio file.")}
        onEnded={() => {
          if (isLocalPlayback) {
            pauseLocalPlayback();
            syncTime(duration);
          } else if (room && room.room.skip_mode !== "auto" && isHost && socketConnected) {
            playNext();
          }
        }}
      />

      <div className="flex w-64 min-w-0 shrink-0 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-secondary">
          {coverUrl ? (
            <img
              src={coverUrl}
              alt=""
              className="h-full w-full object-cover"
            />
          ) : (
            <Music
              size={19}
              className="text-muted-foreground"
            />
          )}
        </div>
        <div className="min-w-0">
          <div className="truncate text-sm font-semibold text-white">{trackTitle}</div>
          <div className="truncate text-xs text-muted-foreground">{artistName}</div>
        </div>
      </div>

      <div className="mx-auto flex min-w-0 max-w-lg flex-1 flex-col items-center gap-1.5">
        <div className="flex items-center gap-4">
          <button
            type="button"
            title="Restart track"
            aria-label="Restart track"
            onClick={restartTrack}
            disabled={!hasTrack || (!isLocalPlayback && !socketConnected)}
            className="cursor-pointer text-muted-foreground transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <SkipBack size={16} />
          </button>
          <button
            type="button"
            onClick={togglePlayback}
            disabled={!hasTrack || (!isLocalPlayback && !socketConnected)}
            aria-label={trackIsPlaying ? "Pause playback" : "Start playback"}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all hover:scale-105 disabled:cursor-not-allowed disabled:opacity-40"
            style={{ background: "var(--primary)" }}
          >
            {trackIsPlaying ? (
              <Pause
                size={15}
                className="text-white"
              />
            ) : (
              <Play
                size={15}
                className="ml-0.5 text-white"
              />
            )}
          </button>
          <button
            type="button"
            title="Skip track"
            aria-label="Skip track"
            onClick={skipTrack}
            disabled={isLocalPlayback || !canSkipCurrentTrack || !socketConnected}
            className="cursor-pointer text-muted-foreground transition-colors hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            <SkipForward size={16} />
          </button>
        </div>
        <div className="flex w-full items-center gap-2">
          <span className="text-[10px] tabular-nums text-muted-foreground">
            {formatDuration(displayedElapsed)}
          </span>
          <input
            type="range"
            min={0}
            max={Math.max(duration, 1)}
            step={1}
            value={displayedElapsed}
            onChange={(event) => setSeekDraft(Number(event.target.value))}
            onPointerUp={commitSeek}
            onKeyUp={commitSeek}
            disabled={!hasTrack || (!isLocalPlayback && !socketConnected)}
            aria-label="Seek in track"
            className="h-1 flex-1 cursor-pointer accent-(--primary) disabled:cursor-not-allowed"
          />
          <span className="text-[10px] tabular-nums text-muted-foreground">
            {formatDuration(duration)}
          </span>
        </div>
      </div>

      <div className="flex w-64 shrink-0 items-center justify-end gap-4">
        {room && !isLocalPlayback && (
          <span className="text-xs text-muted-foreground">
            {room.participants.length} listening
          </span>
        )}
        <div className="flex items-center gap-1.5 text-muted-foreground">
          {volume === 0 ? <VolumeX size={14} /> : <Volume2 size={14} />}
          <input
            type="range"
            min={0}
            max={1}
            step={0.005}
            value={volume}
            onChange={(event) => {
              const nextVolume = Number(event.target.value);
              setVolume(nextVolume);
              if (audioRef.current) audioRef.current.volume = nextVolume;
            }}
            aria-label="Volume"
            className="h-1 w-20 cursor-pointer accent-(--primary)"
          />
        </div>
        {room && (
          <button
            type="button"
            onClick={() => router.push(`/room/${room.room.id}`)}
            className="flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all hover:opacity-90"
            style={{
              background: "rgba(33,205,195,0.15)",
              color: "#21CDC3",
              border: "1px solid rgba(33,205,195,0.3)",
            }}
          >
            <span
              aria-hidden="true"
              className="h-5 w-5 shrink-0 rounded-full bg-cover bg-center"
              style={{
                background: roomCoverPreset.value,
                ...(room.room.cover_url && room.room.cover_url !== "default_room_cover.png"
                  ? { backgroundImage: `url("${room.room.cover_url}")` }
                  : {}),
              }}
            />
            <span className="max-w-24 truncate">{room.room.title}</span>
            <ArrowRight size={11} />
          </button>
        )}
      </div>

      {(audioError || socketError || roomError) && (
        <p
          role="alert"
          className="absolute right-4 bottom-full mb-2 max-w-md rounded-lg bg-red-950 px-3 py-2 text-xs text-red-200 shadow-lg"
        >
          {audioError ?? socketError ?? roomError}
        </p>
      )}
      {room && !socketConnected && (
        <span
          className="sr-only"
          aria-live="polite"
        >
          Reconnecting to room
        </span>
      )}
    </div>
  );
}
