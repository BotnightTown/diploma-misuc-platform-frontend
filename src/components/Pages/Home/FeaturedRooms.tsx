"use client";

import Link from "next/link";
import { Plus } from "lucide-react";
import { useSearch } from "@/context/SearchContext";
import RoomCard from "@/components/Pages/Browse/RoomCard";

const FeaturedRooms = () => {
  const { filteredRooms, loading, error } = useSearch();
  const featuredRooms = filteredRooms.slice(0, 4);

  return (
    <section className="mb-8">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-bold text-white" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
          Live Public Rooms
        </h2>
        <Link
          href="/create-room"
          className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold text-white transition-all hover:opacity-90"
          style={{ background: "var(--primary)" }}
        >
          <Plus size={12} /> Create Room
        </Link>
      </div>
      {error ? (
        <p className="text-sm text-red-400" role="alert">{error}</p>
      ) : loading ? (
        <p className="text-sm text-muted-foreground" role="status">Loading rooms…</p>
      ) : featuredRooms.length === 0 ? (
        <p className="text-sm text-muted-foreground">No public rooms are live right now.</p>
      ) : (
        <div className="grid gap-3 lg:grid-cols-2">
          {featuredRooms.map((room) => <RoomCard key={room.id} room={room} />)}
        </div>
      )}
    </section>
  );
};

export default FeaturedRooms;
