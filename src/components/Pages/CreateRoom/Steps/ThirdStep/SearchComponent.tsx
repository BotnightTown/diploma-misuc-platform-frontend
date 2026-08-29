"use client";
import { useCreateRoomContext } from "@/context/CreateRoomContext";
import { Search } from "lucide-react";

const SearchComponent = () => {
  const { inviteQuery, setInviteQuery } = useCreateRoomContext();
  return (
    <div
      className="flex items-center gap-3 rounded-xl px-4 py-3 mb-4"
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
      }}
    >
      <Search
        size={15}
        style={{ color: "var(--muted-foreground)" }}
        className="shrink-0"
      />
      <input
        value={inviteQuery}
        onChange={(e) => setInviteQuery(e.target.value)}
        placeholder="Search friends by name…"
        className="flex-1 bg-transparent text-sm text-white outline-none"
      />
    </div>
  );
};

export default SearchComponent;
