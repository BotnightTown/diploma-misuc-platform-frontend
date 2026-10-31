"use client";

import { createContext, useContext, useState } from "react";
import { Globe, Sparkles, TrendingUp, Users, LucideIcon } from "lucide-react";
import { ROOMS, ROOMS_LIST } from "@/data/mockData";

export type Room = (typeof ROOMS)[number];

export interface CategoryItem {
  label: string;
  icon: LucideIcon;
  color: string;
}

export const CATEGORIES: CategoryItem[] = [
  { label: "Trending", icon: TrendingUp, color: "#F59E0B" },
  { label: "New Rooms", icon: Sparkles, color: "#21CDC3" },
  { label: "Most Active", icon: Users, color: "#22C55E" },
  { label: "Global", icon: Globe, color: "#FF4D8D" },
];

export const GENRES = [
  "All",
  "Electronic",
  "Lo-Fi",
  "Hip-Hop",
  "Jazz",
  "Indie",
  "EDM",
  "R&B",
  "Classical",
  "Ambient",
] as const;

export type Genre = (typeof GENRES)[number] | string;

interface SearchContextType {
  query: string;
  setQuery: (query: string) => void;
  category: string;
  setCategory: (category: string) => void;
  genre: Genre;
  setGenre: (genre: Genre) => void;
  minListeners: number;
  setMinListeners: (min: number) => void;
  filteredRooms: Room[];
  resetFilters: () => void;
  categories: CategoryItem[];
  genres: readonly string[];
}

const SearchContext = createContext<SearchContextType | null>(null);

export const SearchProvider = ({ children }: { children: React.ReactNode }) => {
  const [query, setQuery] = useState<string>("");
  const [category, setCategory] = useState<string>("Trending");
  const [genre, setGenre] = useState<Genre>("All");
  const [minListeners, setMinListeners] = useState<number>(0);

  const filteredRooms = query.trim()
    ? ROOMS_LIST.filter(
        (r) =>
          r.title.toLowerCase().includes(query.toLowerCase()) ||
          r.description.toLowerCase().includes(query.toLowerCase()),
      )
    : ROOMS_LIST;

  const resetFilters = () => {
    setQuery("");
    setCategory("Trending");
    setGenre("All");
    setMinListeners(0);
  };

  return (
    <SearchContext.Provider
      value={{
        query,
        setQuery,
        category,
        setCategory,
        genre,
        setGenre,
        minListeners,
        setMinListeners,
        filteredRooms,
        resetFilters,
        categories: CATEGORIES,
        genres: GENRES,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearchContext must be used within a SearchProvider");
  }
  return context;
};
