"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Globe, Sparkles, TrendingUp, Users, LucideIcon } from "lucide-react";
import { apiClient } from "@/lib/api/client";

export interface Room {
  id: number;
  title: string;
  description: string;
  host_id: number;
  max_participants: number;
  cover_url: string | null;
  cover_preset: string | null;
  is_public: boolean;
  genres: string[];
  created_at: string;
  users: { id: number; username: string; avatar_url: string };
  _count: { room_participants: number };
}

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
  loading: boolean;
  error: string | null;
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
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    apiClient
      .get<{ data: Room[] }>("/api/rooms?limit=50")
      .then(({ data }) => {
        if (active) setRooms(data.data);
      })
      .catch((cause: unknown) => {
        if (active) {
          setError(cause instanceof Error ? cause.message : "Could not load rooms.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const filteredRooms = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    const matches = rooms.filter((room) => {
      const matchesSearch =
        !searchTerm ||
        room.title.toLowerCase().includes(searchTerm) ||
        room.description.toLowerCase().includes(searchTerm) ||
        room.genres.some((roomGenre) => roomGenre.toLowerCase().includes(searchTerm));
      const matchesGenre = genre === "All" || room.genres.includes(genre);
      return matchesSearch && matchesGenre && room._count.room_participants >= minListeners;
    });

    if (category === "New Rooms") {
      return matches.sort(
        (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
    }
    if (category === "Most Active" || category === "Trending") {
      return matches.sort((a, b) => b._count.room_participants - a._count.room_participants);
    }
    return matches;
  }, [rooms, query, genre, minListeners, category]);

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
        loading,
        error,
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
