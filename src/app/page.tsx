"use client";

import {
  ArrowRight,
  Clock,
  Globe,
  Headphones,
  Plus,
  TrendingUp,
  UserCheck,
  Zap,
} from "lucide-react";
import { MEMBERS, ROOMS } from "../../mock/src/data/mockData";
import Equalizer from "../../mock/src/components/Equalizer";
import { useState } from "react";
import LiveBadge from "@/components/media/LiveBadge";
import RoomCard from "@/components/cards/RoomCard";

const FRIEND_ACTIVITIES = [
  { member: MEMBERS[1], room: ROOMS[1] },
  { member: MEMBERS[3], room: ROOMS[3] },
  { member: MEMBERS[5], room: ROOMS[5] },
  { member: MEMBERS[6], room: ROOMS[0] },
];

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const filters = ["all", "electronic", "lo-fi", "hip-hop", "jazz", "indie", "edm"];

  const filteredRooms =
    activeFilter === "all"
      ? ROOMS
      : ROOMS.filter(
          (r) => r.genre.toLowerCase().replace("-", "") === activeFilter.replace("-", ""),
        );
  return (
    <div className="px-5 py-8 pb-32 sm:px-8">
      <div className="mb-8">
        <div
          className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase mb-2"
          style={{ color: "var(--muted-foreground)" }}
        >
          <Globe size={12} />
          <span>Live right now</span>
        </div>
        <h1
          className="text-3xl font-extrabold text-white mb-1"
          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
        >
          What's Playing
        </h1>
        <p
          className="text-sm"
          style={{ color: "var(--muted-foreground)" }}
        >
          Join a room, listen together, discover new music
        </p>
      </div>

      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2
            className="text-sm font-bold text-white flex items-center gap-2"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            <UserCheck
              size={15}
              style={{ color: "var(--primary)" }}
            />
            Friends Listening Now
          </h2>
          <button
            className="text-xs flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
            style={{ color: "var(--muted-foreground)" }}
          >
            See all <ArrowRight size={11} />
          </button>
        </div>
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
          {FRIEND_ACTIVITIES.map(({ member, room }) => (
            <button
              key={member.id}
              // onClick={() => onJoinRoom(room)}
              className="flex items-center gap-3 p-3 rounded-xl text-left transition-all duration-200 hover:scale-[1.02] group cursor-pointer"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <div className="relative shrink-0">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-10 h-10 rounded-full object-cover"
                  style={{ boxShadow: `0 0 0 2px ${room.accentColor}60` }}
                />
                <div
                  className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2"
                  style={{ background: "#22C55E", borderColor: "var(--card)" }}
                />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-semibold text-white truncate">
                  {member.name.split(" ")[0]}
                </div>
                <div
                  className="text-[10px] truncate flex items-center gap-1"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  <Headphones size={9} />
                  {room.name}
                </div>
              </div>
              <div className="ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <Equalizer color={room.accentColor} />
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2
            className="text-sm font-bold text-white flex items-center gap-2"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            <Zap
              size={15}
              style={{ color: "var(--accent)" }}
            />
            Featured Rooms
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {ROOMS.slice(0, 3).map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              featured
            />
          ))}
        </div>
      </section>

      <section className="mb-10">
        <div className="flex items-center justify-between mb-4">
          <h2
            className="text-sm font-bold text-white flex items-center gap-2"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            <TrendingUp
              size={15}
              style={{ color: "var(--chart-5)" }}
            />
            All Active Rooms
          </h2>
          <div className="flex items-center gap-1.5">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className="px-3 py-1 rounded-full text-xs font-medium transition-all capitalize"
                style={{
                  background: activeFilter === f ? "var(--primary)" : "var(--secondary)",
                  color: activeFilter === f ? "white" : "var(--secondary-foreground)",
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {filteredRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              // onJoin={onJoinRoom}
            />
          ))}
          {filteredRooms.length === 0 && (
            <div
              className="col-span-2 py-16 flex flex-col items-center gap-3"
              style={{ color: "var(--muted-foreground)" }}
            >
              <div className="text-4xl">🎵</div>
              <p className="text-sm">No rooms in this genre right now</p>
            </div>
          )}
        </div>
      </section>

      <section>
        <div
          className="relative overflow-hidden rounded-2xl p-8 flex items-center justify-between"
          style={{
            background:
              "linear-gradient(135deg, rgba(33, 205, 195, 0.2) 0%, rgba(69, 194, 112, 0.14) 100%)",
            border: "1px solid rgba(33, 205, 195, 0.25)",
          }}
        >
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: "radial-gradient(circle at 70% 50%, #21cdc3 0%, transparent 60%)",
            }}
          />
          <div>
            <div className="flex items-center gap-2 mb-2">
              <LiveBadge />
              <span
                className="text-xs"
                style={{ color: "var(--muted-foreground)" }}
              >
                Hosting made easy
              </span>
            </div>
            <h3
              className="text-xl font-extrabold text-white mb-1"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              Start your own room
            </h3>
            <p
              className="text-sm"
              style={{ color: "var(--muted-foreground)" }}
            >
              Invite friends, curate the playlist, be the DJ
            </p>
          </div>
          <button
            className="flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-white transition-all hover:scale-105"
            style={{
              background: "linear-gradient(135deg, #21cdc3, #45c270)",
              fontFamily: "Plus Jakarta Sans, sans-serif",
            }}
          >
            <Plus size={16} /> Create Room
          </button>
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2
            className="text-sm font-bold text-white flex items-center gap-2"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            <Globe
              size={15}
              style={{ color: "#F59E0B" }}
            />
            Trending Communities
          </h2>
        </div>
        <div className="grid grid-cols-3 xl:grid-cols-6 gap-3">
          {["Synthwave", "Lo-Fi", "Hip-Hop", "Jazz", "Indie", "EDM"].map((genre, i) => {
            const room = ROOMS[i];
            return (
              <button
                key={genre}
                // onClick={() => onJoinRoom(room)}
                className="p-4 rounded-xl text-center transition-all hover:scale-105"
                style={{
                  background: `${room.accentColor}12`,
                  border: `1px solid ${room.accentColor}28`,
                }}
              >
                <div className="text-2xl mb-2">{["🌆", "☕", "🎤", "🎷", "🌿", "⚡"][i]}</div>
                <div className="text-xs font-semibold text-white">{genre}</div>
                <div
                  className="text-[10px] mt-0.5"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {[47, 234, 89, 156, 31, 312][i]} listening
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-10">
        <div className="flex items-center justify-between mb-4">
          <h2
            className="text-sm font-bold text-white flex items-center gap-2"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            <Clock
              size={15}
              style={{ color: "var(--muted-foreground)" }}
            />
            Recently Visited
          </h2>
        </div>
        <div className="flex flex-col gap-2">
          {ROOMS.slice(3, 6).map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              // onJoin={onJoinRoom}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
