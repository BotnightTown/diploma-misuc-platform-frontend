import { useFriendsContext } from "@/context/FriendsContext";
import { Search } from "lucide-react";

const SearchBar = () => {
  const { query, setQuery } = useFriendsContext();
  return (
    <div
      className="flex items-center gap-3 rounded-xl px-4 py-2.5 mb-6"
      style={{ background: "var(--card)", border: "1px solid var(--border)" }}
    >
      <Search
        size={16}
        style={{ color: "var(--muted-foreground)" }}
      />
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search friends…"
        className="flex-1 bg-transparent text-sm text-white outline-none"
      />
    </div>
  );
};

export default SearchBar;
