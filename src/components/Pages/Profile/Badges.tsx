import { Award } from "lucide-react";

const BADGES = [
  { emoji: "🔥", label: "On Fire", desc: "7-day streak" },
  { emoji: "🎵", label: "DJ Master", desc: "Hosted 50+ rooms" },
  { emoji: "👑", label: "Trendsetter", desc: "Added 100 songs" },
  { emoji: "⚡", label: "First Listen", desc: "Discovered 20 artists" },
  { emoji: "🌍", label: "Globetrotter", desc: "Joined 10 genre rooms" },
  { emoji: "💜", label: "Community Pillar", desc: "500 helpful votes" },
];

const Badges = () => {
  return (
    <section>
      <h2
        className="text-sm font-bold text-white mb-4 flex items-center gap-2"
        style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
      >
        <Award
          size={15}
          style={{ color: "#F59E0B" }}
        />{" "}
        Badges
      </h2>
      <div className="grid grid-cols-2 gap-2">
        {BADGES.map((badge) => (
          <div
            key={badge.label}
            className="p-3 rounded-xl text-center transition-all hover:scale-105"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
            }}
          >
            <div className="text-2xl mb-1">{badge.emoji}</div>
            <div className="text-xs font-semibold text-white">{badge.label}</div>
            <div
              className="text-[10px] mt-0.5"
              style={{ color: "var(--muted-foreground)" }}
            >
              {badge.desc}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Badges;
