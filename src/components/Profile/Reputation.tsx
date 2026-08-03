import { Star } from "lucide-react";

const Reputation = () => {
  return (
    <section>
      <h2
        className="text-sm font-bold text-white mb-4 flex items-center gap-2"
        style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
      >
        <Star size={15} style={{ color: "#FF4D8D" }} /> Reputation
      </h2>
      <div
        className="p-4 rounded-xl"
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
        }}
      >
        <div className="flex justify-between items-baseline mb-2">
          <div
            className="text-3xl font-extrabold text-white"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            4,820
          </div>
          <div className="text-xs" style={{ color: "#22C55E" }}>
            +120 this week
          </div>
        </div>
        <div
          className="text-xs mb-3"
          style={{ color: "var(--muted-foreground)" }}
        >
          Level 12 · Harmoniq Veteran
        </div>
        <div
          className="h-2 rounded-full overflow-hidden mb-2"
          style={{ background: "rgba(255,255,255,0.08)" }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: "68%",
              background: "linear-gradient(to right, #7C5CFF, #FF4D8D)",
            }}
          />
        </div>
        <div
          className="flex justify-between text-[10px]"
          style={{ color: "var(--muted-foreground)" }}
        >
          <span>4,820 XP</span>
          <span>7,000 for Level 13</span>
        </div>
      </div>
    </section>
  );
};

export default Reputation;
