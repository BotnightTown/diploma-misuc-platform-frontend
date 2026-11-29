"use client";

import { useSearch } from "@/context/SearchContext";
import { Search, SlidersHorizontal } from "lucide-react";

const SearchBar = () => {
  const { query, setQuery } = useSearch();

  return (
    <div
      className="flex items-center gap-3 rounded-2xl px-4 py-3 mb-6"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <Search
        size={18}
        style={{ color: "var(--muted-foreground)" }}
        className="shrink-0"
      />
      <input
        type="text"
        placeholder="Search rooms, artists, genres…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-1 bg-transparent text-sm text-white outline-none"
      />
      <button
        type="button"
        onClick={() =>
          document.getElementById("room-filters")?.scrollIntoView({
            behavior: "smooth",
            block: "center",
          })
        }
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer"
        style={{ background: "rgba(33,205,195,0.15)", color: "#21CDC3" }}
      >
        <SlidersHorizontal size={12} /> Filters
      </button>
    </div>
  );
};

export default SearchBar;
