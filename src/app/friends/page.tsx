"use client";

import CategoryTabs from "@/components/Friends/CategoryTabs";
import FriendsHeader from "@/components/Friends/FriendsHeader";
import FriendsTabs from "@/components/Friends/FriendsTabs";
import SearchBar from "@/components/Friends/SearchBar";
import { FriendProvider } from "@/context/FriendsContext";

const FriendsPage = () => {
  return (
    <FriendProvider>
      <div className="px-8 py-8 pb-32">
        <FriendsHeader />
        <SearchBar />
        <CategoryTabs />
        <FriendsTabs />
      </div>
    </FriendProvider>
  );
};

export default FriendsPage;
