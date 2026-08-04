"use client";

import CategoryTabs from "@/components/Pages/Friends/CategoryTabs";
import FriendsHeader from "@/components/Pages/Friends/FriendsHeader";
import FriendsTabs from "@/components/Pages/Friends/FriendsTabs";
import SearchBar from "@/components/Pages/Friends/SearchBar";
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
