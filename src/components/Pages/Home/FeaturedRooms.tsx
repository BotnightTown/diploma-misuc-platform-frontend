import RoomCard from "@/components/cards/RoomCard";
import { ROOMS_LIST } from "@/data/mockData";
import { Plus } from "lucide-react";
import React from "react";

const FeaturedRooms = () => {
  const featured = ROOMS_LIST.slice(0, 2);
  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2
          className="text-sm font-bold text-white"
          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
        >
          Featured Rooms
        </h2>
        <button
          // onClick={onCreateRoom}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold text-white transition-all hover:opacity-90 cursor-pointer"
          style={{ background: "var(--primary)" }}
        >
          <Plus size={12} /> Create Room
        </button>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {featured.map((room) => (
          <RoomCard
            key={room.id}
            room={room}
            featured
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedRooms;
