"use client";

import { useSearch } from "@/context/SearchContext";

const CategoryTabs = () => {
  const { categories, setCategory, category } = useSearch();

  return (
    <div
      id="room-filters"
      className="flex gap-2 mb-6 overflow-x-auto pb-1"
      style={{ scrollbarWidth: "none" }}
    >
      {categories.map(({ label, icon: Icon, color }) => (
        <button
          key={label}
          onClick={() => setCategory(label)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all cursor-pointer"
          style={{
            background: category === label ? `${color}18` : "var(--secondary)",
            color: category === label ? color : "var(--muted-foreground)",
            border: category === label ? `1px solid ${color}35` : "1px solid transparent",
          }}
        >
          <Icon size={14} /> {label}
        </button>
      ))}
    </div>
  );
};

export default CategoryTabs;
