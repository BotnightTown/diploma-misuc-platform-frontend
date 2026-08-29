"use client";

import { Headphones, Plus } from "lucide-react";
import RoomCard from "@/components/cards/RoomCard";
import { ROOMS_LIST } from "@/data/mockData";
import HeaderHome from "@/components/Pages/Home/HeaderHome";
import FriendsRow from "@/components/Pages/Home/FriendsRow";
import FeaturedRooms from "@/components/Pages/Home/FeaturedRooms";

export default function HomePage() {
  const rest = ROOMS_LIST.slice(2);

  return (
    <div className="px-5 py-8 pb-32 sm:px-8">
      <HeaderHome />
      {/* TODO: а хуй його знає. треба якось відстежити в якій кімнаті друзі і потім шоб тут показувалося, потім зроблю (Після кімнат) */}
      <FriendsRow />

      <FeaturedRooms />

      {rest.length > 0 && (
        <section>
          <h2
            className="text-sm font-bold text-white mb-4"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            More Rooms
          </h2>
          <div className="flex flex-col gap-2">
            {rest.map((room) => (
              <RoomCard
                key={room.id}
                room={room}
              />
            ))}
          </div>
        </section>
      )}
      {ROOMS_LIST.length === 0 && (
        <div
          className="flex flex-col items-center gap-4 py-20 rounded-2xl"
          style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        >
          <Headphones
            size={40}
            style={{ color: "var(--muted-foreground)" }}
          />
          <p className="text-white font-semibold">No rooms live right now</p>
          <button
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer"
            style={{ background: "var(--primary)" }}
          >
            <Plus size={15} /> Start one
          </button>
        </div>
      )}
    </div>
  );
}
