"use client";

import { useSearch } from "@/context/SearchContext";

const GenreChips = () => {
  const { genres, genre, setGenre } = useSearch();

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {genres.map((g) => (
        <button
          key={g}
          onClick={() => setGenre(g)}
          className="px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer"
          style={{
            background: genre === g ? "var(--primary)" : "var(--secondary)",
            color: genre === g ? "white" : "var(--secondary-foreground)",
          }}
        >
          {g}
        </button>
      ))}
    </div>
  );
};

export default GenreChips;
