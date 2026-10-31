"use client";

import { apiClient } from "@/lib/api/client";
import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DEFAULT_ROOM_COVER_PRESET, ROOM_COVER_PRESETS, RoomCoverPreset } from "@/data/roomCovers";
import { getApiErrorMessage } from "@/lib/api/errors";

export type CoverGradientType = RoomCoverPreset;

interface CreateRoomContextType {
  step: 1 | 2;
  setStep: (step: 1 | 2) => void;
  coverGradients: CoverGradientType[];
  selectedCover: CoverGradientType;
  setSelectedCover: (selectedCover: CoverGradientType) => void;
  name: string;
  setName: (name: string) => void;
  description: string;
  setDescription: (description: string) => void;
  selectedGenres: string[];
  setSelectedGenres: (selectedGenres: string[]) => void;
  currentAccent: string;
  nameError: string;
  setNameError: (nameError: string) => void;
  coverError: string;
  setCoverError: (coverError: string) => void;
  createError: string | null;
  setCreateError: (createError: string | null) => void;
  toggleGenre: (g: string) => void;
  genres: string[];
  canProceedStep1: boolean;
  queuePerm: QueuePerm;
  setQueuePerm: (queuePerm: QueuePerm) => void;
  skipMode: SkipMode;
  setSkipMode: (skipMode: SkipMode) => void;
  voteThreshold: number;
  setVoteThreshold: (voteThreshold: number) => void;
  maxListeners: number;
  setMaxListeners: (maxListeners: number) => void;
  allowChat: boolean;
  setAllowChat: (allowChat: boolean) => void;
  creating: boolean;
  handleCreate: () => void;
  customCoverFile: File | null;
  setCustomCoverFile: (file: File | null) => void;
  customCoverPreview: string | null;
  setCustomCoverPreview: (preview: string | null) => void;
}

type QueuePerm = "everyone" | "friends" | "moderators" | "host";
type SkipMode = "vote" | "host" | "auto";

const CreateRoomContext = createContext<CreateRoomContextType | null>(null);

const GENRES = [
  "Electronic",
  "Synthwave",
  "Lo-Fi",
  "Hip-Hop",
  "R&B",
  "Jazz",
  "Indie",
  "Pop",
  "Rock",
  "Classical",
  "Ambient",
  "Drum & Bass",
  "House",
  "Techno",
  "Metal",
  "Random",
];

export const CreateRoomProvider = ({ children }: { children: React.ReactNode }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedCover, setSelectedCover] = useState(DEFAULT_ROOM_COVER_PRESET);
  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [nameError, setNameError] = useState<string>("");
  const [coverError, setCoverError] = useState<string>("");
  const [queuePerm, setQueuePerm] = useState<QueuePerm>("everyone");
  const [skipMode, setSkipMode] = useState<SkipMode>("vote");
  const [voteThreshold, setVoteThreshold] = useState<number>(60);
  const [maxListeners, setMaxListeners] = useState<number>(100);
  const [allowChat, setAllowChat] = useState<boolean>(true);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [customCoverFile, setCustomCoverFile] = useState<File | null>(null);
  const [customCoverPreview, setCustomCoverPreview] = useState<string | null>(null);
  const router = useRouter();

  useEffect(
    () => () => {
      if (customCoverPreview) URL.revokeObjectURL(customCoverPreview);
    },
    [customCoverPreview],
  );

  const currentAccent = selectedCover.accent;

  const toggleGenre = (g: string) => {
    setCreateError(null);
    setSelectedGenres((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : prev.length < 4 ? [...prev, g] : prev,
    );
  };

  const canProceedStep1 = !coverError;

  const handleCreate = async () => {
    const hasInvalidName = name.trim().length < 2;
    const hasNoGenres = selectedGenres.length === 0;
    if (hasInvalidName) setNameError("Room name must contain at least 2 characters");
    if (hasNoGenres) setCreateError("Select at least one genre");

    if (!canProceedStep1 || hasInvalidName || hasNoGenres) return;
    setCreateError(null);
    setCreating(true);

    try {
      const formData = new FormData();
      formData.append("title", name.trim());
      formData.append("description", description.trim());
      formData.append("genres", JSON.stringify(selectedGenres));
      formData.append("max_participants", String(maxListeners));
      formData.append("queue_permission", queuePerm);
      formData.append("skip_mode", skipMode);
      formData.append("vote_threshold", String(voteThreshold));
      formData.append("allow_chat", String(allowChat));

      if (customCoverFile) {
        formData.append("cover", customCoverFile);
      } else {
        formData.append("cover_preset", selectedCover.id);
      }

      const response = await apiClient.post("/api/rooms", formData);
      const roomId = response.data.data.id;
      router.push(`/room/${roomId}`);
    } catch (error: unknown) {
      setCreateError(getApiErrorMessage(error));
    } finally {
      setCreating(false);
    }
  };
  return (
    <CreateRoomContext.Provider
      value={{
        step,
        setStep,
        coverGradients: ROOM_COVER_PRESETS,
        selectedCover,
        setSelectedCover,
        name,
        setName,
        description,
        setDescription,
        selectedGenres,
        setSelectedGenres,
        currentAccent,
        nameError,
        setNameError,
        coverError,
        setCoverError,
        createError,
        setCreateError,
        toggleGenre,
        genres: GENRES,
        canProceedStep1,
        queuePerm,
        setQueuePerm,
        skipMode,
        setSkipMode,
        voteThreshold,
        setVoteThreshold,
        maxListeners,
        setMaxListeners,
        allowChat,
        setAllowChat,
        creating,
        handleCreate,
        customCoverFile,
        setCustomCoverFile,
        customCoverPreview,
        setCustomCoverPreview,
      }}
    >
      {children}
    </CreateRoomContext.Provider>
  );
};

export const useCreateRoomContext = () => {
  const context = useContext(CreateRoomContext);
  if (!context) {
    throw new Error("useCreateRoomContext must be used within a CreateRoomProvide");
  }
  return context;
};
