"use client";

import { apiClient } from "@/lib/api/client";
import { createContext, useContext, useState } from "react";
import { useAuthContext } from "./AuthContext";
import { useProfile } from "@/hooks/useProfile";
import { UserType } from "@/types/UserTypes";
import { useFriends } from "@/hooks/useFriends";
import { useRouter } from "next/navigation";

export type CoverGradientType = {
  id: string;
  label: string;
  value: string;
  accent: string;
};

interface CreateRoomContextType {
  step: 1 | 2 | 3;
  setStep: (step: 1 | 2 | 3) => void;
  coverGradients: CoverGradientType[];
  selectedCover: CoverGradientType;
  setSelectedCover: (selectedCover: CoverGradientType) => void;
  isPublic: boolean;
  setIsPublic: (isPublic: boolean) => void;
  name: string;
  setName: (name: string) => void;
  description: string;
  setDescription: (description: string) => void;
  selectedGenres: string[];
  setSelectedGenres: (selectedGenres: string[]) => void;
  currentAccent: string;
  nameError: string;
  setNameError: (nameError: string) => void;
  toggleGenre: (g: string) => void;
  genres: string[];
  filteredFriends: UserType[];
  canProceedStep1: boolean;
  canProceedStep2: boolean;
  queuePerm: QueuePerm;
  setQueuePerm: (queuePerm: QueuePerm) => void;
  skipMode: SkipMode;
  setSkipMode: (skipMode: SkipMode) => void;
  voteThreshold: number;
  setVoteThreshold: (voteThreshold: number) => void;
  maxListeners: number | null;
  setMaxListeners: (maxListeners: number | null) => void;
  allowChat: boolean;
  setAllowChat: (allowChat: boolean) => void;
  inviteQuery: string;
  setInviteQuery: (inviteQuery: string) => void;
  invitedFriends: string[];
  setInvitedFriends: (invitedFriends: string[]) => void;
  toggleInvite: (id: string) => void;
  creating: boolean;
  handleCreate: () => void;
  customCoverFile: File | null;
  setCustomCoverFile: (file: File | null) => void;
}

type QueuePerm = "everyone" | "friends" | "moderators" | "host";
type SkipMode = "vote" | "host" | "auto";

const CreateRoomContext = createContext<CreateRoomContextType | null>(null);

const COVER_GRADIENTS = [
  {
    id: "violet-pink",
    label: "Neon Dusk",
    value: "linear-gradient(135deg, #7C5CFF 0%, #FF4D8D 100%)",
    accent: "#7C5CFF",
  },
  {
    id: "cyan-blue",
    label: "Ocean Deep",
    value: "linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)",
    accent: "#06B6D4",
  },
  {
    id: "amber-orange",
    label: "Sunset Hour",
    value: "linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)",
    accent: "#F59E0B",
  },
  {
    id: "green-teal",
    label: "Forest Rave",
    value: "linear-gradient(135deg, #22C55E 0%, #06B6D4 100%)",
    accent: "#22C55E",
  },
  {
    id: "pink-rose",
    label: "Cherry Blossom",
    value: "linear-gradient(135deg, #FF4D8D 0%, #FB923C 100%)",
    accent: "#FF4D8D",
  },
  {
    id: "indigo-violet",
    label: "Midnight Run",
    value: "linear-gradient(135deg, #4F46E5 0%, #7C5CFF 100%)",
    accent: "#4F46E5",
  },
  {
    id: "dark-silver",
    label: "Monochrome",
    value: "linear-gradient(135deg, #374151 0%, #1F2937 100%)",
    accent: "#6B7280",
  },
  {
    id: "gold-amber",
    label: "Late Night Jazz",
    value: "linear-gradient(135deg, #B45309 0%, #F59E0B 100%)",
    accent: "#B45309",
  },
];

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
];

export const CreateRoomProvider = ({ children }: { children: React.ReactNode }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedCover, setSelectedCover] = useState(COVER_GRADIENTS[0]);
  const [isPublic, setIsPublic] = useState<boolean>(true);
  const [name, setName] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [nameError, setNameError] = useState<string>("");
  const [queuePerm, setQueuePerm] = useState<QueuePerm>("everyone");
  const [skipMode, setSkipMode] = useState<SkipMode>("vote");
  const [voteThreshold, setVoteThreshold] = useState<number>(60);
  const [maxListeners, setMaxListeners] = useState<number | null>(null);
  const [allowChat, setAllowChat] = useState<boolean>(true);
  const [inviteQuery, setInviteQuery] = useState<string>("");
  const [invitedFriends, setInvitedFriends] = useState<string[]>([]);
  const [creating, setCreating] = useState(false);
  const [customCoverFile, setCustomCoverFile] = useState<File | null>(null);
  const { user } = useAuthContext();
  const { friends } = useFriends(user?.id!);
  const router = useRouter();

  const currentAccent = selectedCover.accent;

  const toggleGenre = (g: string) => {
    setSelectedGenres((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : prev.length < 4 ? [...prev, g] : prev,
    );
  };

  const canProceedStep1 = name.trim().length >= 2 && selectedGenres.length > 0;
  const canProceedStep2 = true;

  const filteredFriends = friends.filter(
    (f) => !inviteQuery || f.username.toLowerCase().includes(inviteQuery.toLowerCase()),
  );

  const toggleInvite = (id: string) => {
    setInvitedFriends((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleCreate = async () => {
    if (!name.trim()) {
      setNameError("Room name is required");
      return;
    }
    setCreating(true);

    const formData = new FormData();
    formData.append("title", name); // бекенд очікує "title", не "name"
    formData.append("description", description);
    formData.append("genres", JSON.stringify(selectedGenres));
    formData.append("is_public", String(isPublic));
    formData.append("max_participants", String(maxListeners ?? 100));
    formData.append("queue_permission", queuePerm);
    formData.append("skip_mode", skipMode);
    formData.append("vote_threshold", String(voteThreshold));
    formData.append("allow_chat", String(allowChat));

    if (customCoverFile) {
      formData.append("cover", customCoverFile);
    }
    // якщо файл не вибраний — cover_url лишається дефолтним на бекенді;
    // preset-градієнти (COVER_GRADIENTS) не зберігаються в БД, це суто фронтенд-прев'ю

    const response = await apiClient.post("/api/rooms", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    const roomId = response.data.data.id; // структура HateoasResponse: { data: { id, ... }, _links: [...] }
    router.push(`/room/${roomId}`);
    setCreating(false);
  };
  return (
    <CreateRoomContext.Provider
      value={{
        step,
        setStep,
        coverGradients: COVER_GRADIENTS,
        selectedCover,
        setSelectedCover,
        isPublic,
        setIsPublic,
        name,
        setName,
        description,
        setDescription,
        selectedGenres,
        setSelectedGenres,
        currentAccent,
        nameError,
        setNameError,
        toggleGenre,
        genres: GENRES,
        filteredFriends,
        canProceedStep1,
        canProceedStep2,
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
        inviteQuery,
        setInviteQuery,
        invitedFriends,
        setInvitedFriends,
        toggleInvite,
        creating,
        handleCreate,
        customCoverFile,
        setCustomCoverFile,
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
