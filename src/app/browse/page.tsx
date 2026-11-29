import ListenerFilter from "@/components/Pages/Browse/ListenerFilter";
import SearchBar from "@/components/Pages/Browse/SearchBar";
import { SearchProvider } from "@/context/SearchContext";
import CategoryTabs from "@/components/Pages/Browse/CategoryTabs";
import GenreChips from "@/components/Pages/Browse/GenreChips";

const BrowsePage = () => {
  return (
    <SearchProvider>
      <div className="px-8 py-8 pb-32">
        <div className="mb-8">
          <h1
            className="text-2xl font-extrabold text-white mb-1"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            Browse Rooms
          </h1>
          <p
            className="text-sm"
            style={{ color: "var(--muted-foreground)" }}
          >
            Discover active public rooms and join the music
          </p>
        </div>

        <SearchBar />

        <CategoryTabs />
        <GenreChips />
        <ListenerFilter />
      </div>
    </SearchProvider>
  );
};

export default BrowsePage;
