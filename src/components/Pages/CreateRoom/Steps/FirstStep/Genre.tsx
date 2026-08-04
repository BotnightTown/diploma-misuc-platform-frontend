"use client";
import { useCreateRoomContext } from "@/context/CreateRoomContext";
import Label from "../Label";

const Genre = () => {
  const { selectedGenres, currentAccent, toggleGenre, genres } = useCreateRoomContext();
  return (
    <section>
      <div className="flex items-baseline justify-between mb-3">
        <Label required>
          Genre{" "}
          <span
            className="font-normal text-xs"
            style={{ color: "var(--muted-foreground)" }}
          >
            (pick up to 4)
          </span>
        </Label>
        <span
          className="text-xs font-semibold"
          style={{
            color: selectedGenres.length === 4 ? currentAccent : "var(--muted-foreground)",
          }}
        >
          {selectedGenres.length}/4
        </span>
      </div>
      <div className="flex flex-wrap gap-2">
        {genres.map((g) => {
          const sel = selectedGenres.includes(g);
          const disabled = !sel && selectedGenres.length >= 4;
          return (
            <button
              key={g}
              onClick={() => toggleGenre(g)}
              disabled={disabled}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer"
              style={{
                background: sel ? currentAccent : "var(--secondary)",
                color: sel
                  ? "white"
                  : disabled
                    ? "rgba(184,188,200,0.35)"
                    : "var(--secondary-foreground)",
                transform: sel ? "scale(1.05)" : "scale(1)",
              }}
            >
              {g}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default Genre;
