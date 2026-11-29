"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useAuthContext } from "@/context/AuthContext";
import { usersApi } from "@/lib/api/resources";
import { getApiErrorMessage } from "@/lib/api/errors";
import type { UserType } from "@/types/UserTypes";

export interface Friend {
  id: number;
  name: string;
  avatar: string;
}

interface FriendsContextType {
  query: string;
  setQuery: (query: string) => void;
  friends: Friend[];
  loading: boolean;
  error: string | null;
}

const FriendsContext = createContext<FriendsContextType | null>(null);

export const FriendProvider = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuthContext();
  const [query, setQuery] = useState("");
  const [friends, setFriends] = useState<Friend[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;

    let active = true;
    queueMicrotask(() => setLoading(true));
    usersApi
      .getFriends(user.id, 1, 100)
      .then((response) => {
        if (!active) return;
        setFriends(
          response.data.map((friend: UserType) => ({
            id: friend.id,
            name: friend.username,
            avatar: friend.avatar_url,
          })),
        );
        setError(null);
      })
      .catch((cause: unknown) => {
        if (active) setError(getApiErrorMessage(cause));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user]);

  const filteredFriends = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase();
    return friends.filter((friend) => friend.name.toLocaleLowerCase().includes(searchTerm));
  }, [friends, query]);

  return (
    <FriendsContext.Provider
      value={{ query, setQuery, friends: user ? filteredFriends : [], loading: !!user && loading, error }}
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
