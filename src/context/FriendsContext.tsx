"use client";

import { createContext, useContext, useState } from "react";
import { MEMBERS, ROOMS } from "../../mock/src/data/mockData";

// Отримуємо типи з ваших мокових даних (або імпортуйте ваші інтерфейси Member / Room)
export type Member = (typeof MEMBERS)[number];
export type Room = (typeof ROOMS)[number];

export type FriendStatus = "listening" | "online" | "offline";
export type TabType = "all" | "online" | "requests";

export interface Friend extends Member {
  status: FriendStatus;
  room: Room | null;
  mutualFriends: number;
}

export interface FriendRequest extends Member {
  mutualFriends: number;
}

interface FriendsContextType {
  tab: TabType;
  setTab: (tab: TabType) => void;
  query: string;
  setQuery: (query: string) => void;
  friends: Friend[];
  online: Friend[];
  listening: Friend[];
  requests: FriendRequest[];
  requestsCount: number;
}

const FRIEND_DATA: Friend[] = MEMBERS.map((m, i) => ({
  ...m,
  status: (
    [
      "listening",
      "listening",
      "online",
      "listening",
      "offline",
      "listening",
      "online",
      "offline",
    ] as const
  )[i],
  room: [ROOMS[0], ROOMS[1], null, ROOMS[3], null, ROOMS[5], null, null][i] ?? null,
  mutualFriends: [3, 7, 2, 5, 1, 8, 4, 2][i],
}));

const REQUESTS: FriendRequest[] = [
  { ...MEMBERS[6], mutualFriends: 3 },
  { ...MEMBERS[7], mutualFriends: 1 },
];

const FriendsContext = createContext<FriendsContextType | null>(null);

export const FriendProvider = ({ children }: { children: React.ReactNode }) => {
  const [tab, setTab] = useState<TabType>("all");
  const [query, setQuery] = useState<string>("");

  const friends = FRIEND_DATA.filter(
    (f) => !query || f.name.toLowerCase().includes(query.toLowerCase()),
  );
  const online = friends.filter((f) => f.status !== "offline");
  const listening = friends.filter((f) => f.status === "listening");

  return (
    <FriendsContext.Provider
      value={{
        tab,
        setTab,
        query,
        setQuery,
        friends,
        online,
        listening,
        requests: REQUESTS,
        requestsCount: REQUESTS.length,
      }}
    >
      {children}
    </FriendsContext.Provider>
  );
};

export const useFriendsContext = () => {
  const context = useContext(FriendsContext);
  if (!context) {
    throw new Error("useFriendsContext must be used within a FriendProvider");
  }
  return context;
};
