"use client";

import { useSearch } from "@/context/SearchContext";
import RoomCard from "./RoomCard";
import EmptyState from "./EmptyState";

const ListenerFilter = () => {
  const { minListeners, setMinListeners, filteredRooms, query, loading, error } = useSearch();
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
              background: minListeners === n ? "rgba(33,205,195,0.2)" : "var(--secondary)",
              color: minListeners === n ? "#21CDC3" : "var(--muted-foreground)",
            }}
          >
            {n === 0 ? "Any" : `${n}+`}
          </button>
        ))}
        <div
          className="ml-auto text-xs"
          style={{ color: "var(--muted-foreground)" }}
        >
          {loading ? "Loading rooms…" : `${filteredRooms.length} rooms found`}
        </div>
      </div>

      {error ? (
        <p className="text-sm text-red-400" role="alert">{error}</p>
      ) : loading ? (
        <p className="text-sm text-muted-foreground" role="status">Loading rooms…</p>
      ) : filteredRooms.length === 0 ? (
        <EmptyState query={query} />
      ) : (
        <div className="flex flex-col gap-3">
          {filteredRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default ListenerFilter;
