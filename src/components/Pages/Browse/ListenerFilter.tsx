"use client";

import RoomCard from "@/components/cards/RoomCard";
import { useSearch } from "@/context/SearchContext";

const ListenerFilter = () => {
  const { minListeners, setMinListeners, filteredRooms, setQuery, setGenre } = useSearch();
  return (
    <>
      <div
        className="flex items-center gap-4 mb-8 p-4 rounded-2xl"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
      >
        <span
          className="text-xs font-semibold"
          style={{ color: "var(--muted-foreground)" }}
        >
          Min. listeners:
        </span>
        {[0, 50, 100, 200].map((n) => (
          <button
            key={n}
            onClick={() => setMinListeners(n)}
            className="px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer"
            style={{
              background: minListeners === n ? "rgba(124,92,255,0.2)" : "var(--secondary)",
              color: minListeners === n ? "#A89AFF" : "var(--muted-foreground)",
            }}
          >
            {n === 0 ? "Any" : `${n}+`}
          </button>
        ))}
        <div
          className="ml-auto text-xs"
          style={{ color: "var(--muted-foreground)" }}
        >
          {filteredRooms.length} rooms found
        </div>
      </div>

      {filteredRooms.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              // onJoin={onJoinRoom}
              featured
            />
          ))}
        </div>
      ) : (
        <div
          className="py-24 flex flex-col items-center gap-4"
          style={{ color: "var(--muted-foreground)" }}
        >
          <div className="text-5xl">🔍</div>
          <p className="text-base font-semibold">No rooms match your filters</p>
          <p className="text-sm">Try broadening your search or changing the genre</p>
          <button
            onClick={() => {
              setQuery("");
              setGenre("All");
              setMinListeners(0);
            }}
            className="px-4 py-2 rounded-xl text-sm font-semibold text-white mt-2"
            style={{ background: "var(--primary)" }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
};

export default ListenerFilter;
