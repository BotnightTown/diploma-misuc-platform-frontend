"use client";

import { CoverGradientType } from "@/types/RoomTypes";
import { createContext, useContext, useState } from "react";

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
  canProceedStep1: boolean;
}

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

  const currentAccent = selectedCover.accent;

  const toggleGenre = (g: string) => {
    setSelectedGenres((prev) =>
      prev.includes(g) ? prev.filter((x) => x !== g) : prev.length < 4 ? [...prev, g] : prev,
    );
  };

  const canProceedStep1 = name.trim().length >= 2 && selectedGenres.length > 0;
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
        canProceedStep1,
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
