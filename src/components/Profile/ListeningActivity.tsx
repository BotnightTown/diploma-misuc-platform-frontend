import { Flame, Heart, Music, TrendingUp } from "lucide-react";
const ListeningActivity = () => {
  return (
    <section>
      <h2
        className="text-sm font-bold text-white mb-4 flex items-center gap-2"
        style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
      >
        <TrendingUp
          size={15}
          style={{ color: "#FF4D8D" }}
        />{" "}
        Listening Activity
      </h2>
      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          {
            label: "Listening streak",
            value: "7 days",
            icon: Flame,
            color: "#F59E0B",
          },
          {
            label: "This week",
            value: "34h 12m",
            icon: Music,
            color: "#7C5CFF",
          },
          {
            label: "Songs liked",
            value: "892",
            icon: Heart,
            color: "#FF4D8D",
          },
        ].map(({ label, value, icon: Icon, color }) => (
          <div
            key={label}
            className="p-4 rounded-xl"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
            }}
          >
            <Icon
              size={18}
              style={{ color }}
              className="mb-2"
            />
            <div
              className="text-xl font-extrabold text-white"
              style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
            >
              {value}
            </div>
            <div
              className="text-xs"
              style={{ color: "var(--muted-foreground)" }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
      <div
        className="p-4 rounded-xl"
        style={{
          background: "var(--card)",
          border: "1px solid var(--border)",
        }}
      >
        <div
          className="text-xs mb-3"
          style={{ color: "var(--muted-foreground)" }}
        >
          Hours per day — last 7 days
        </div>
        <div className="flex items-end gap-2 h-16">
          {[3, 5, 2, 8, 6, 4, 7].map((h, i) => (
            <div
              key={i}
              className="flex-1 flex flex-col items-center gap-1"
            >
              <div
                className="w-full rounded-t-sm"
                style={{
                  height: `${(h / 8) * 100}%`,
                  background: "linear-gradient(to top, #7C5CFF, #FF4D8D)",
                  opacity: 0.4 + (i / 6) * 0.6,
                }}
              />
              <span
                className="text-[9px]"
                style={{ color: "var(--muted-foreground)" }}
              >
                {["M", "T", "W", "T", "F", "S", "S"][i]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ListeningActivity;
