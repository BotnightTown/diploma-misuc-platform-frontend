import { useFriendsContext } from "@/context/FriendsContext";

const CategoryTabs = () => {
  const { friends, online, requests, setTab, tab } = useFriendsContext();
  return (
    <div
      className="flex gap-1 mb-6 p-1 rounded-xl w-fit"
      style={{ background: "var(--secondary)" }}
    >
      {(
        [
          { id: "all", label: `All (${friends.length})` },
          { id: "online", label: `Online (${online.length})` },
          { id: "requests", label: `Requests (${requests.length})` },
        ] as const
      ).map((t) => (
        <button
          key={t.id}
          onClick={() => setTab(t.id)}
          className="px-4 py-1.5 rounded-lg text-sm font-medium transition-all cursor-pointer"
          style={{
            background: tab === t.id ? "var(--card)" : "transparent",
            color: tab === t.id ? "white" : "var(--muted-foreground)",
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
