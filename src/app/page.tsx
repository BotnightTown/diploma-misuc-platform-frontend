"use client";

import HeaderHome from "@/components/Pages/Home/HeaderHome";
import FeaturedRooms from "@/components/Pages/Home/FeaturedRooms";
import { SearchProvider } from "@/context/SearchContext";

export default function HomePage() {
  return (
    <SearchProvider>
      <div className="px-5 py-8 pb-32 sm:px-8">
        <HeaderHome />
        <FeaturedRooms />
      </div>
    </SearchProvider>
  );
}
