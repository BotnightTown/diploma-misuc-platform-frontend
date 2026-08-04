import { Calendar } from "lucide-react";
const UpcomingEvents = () => {
  return (
    <section>
      <h2
        className="text-sm font-bold text-white mb-4 flex items-center gap-2"
        style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
      >
        <Calendar
          size={15}
          style={{ color: "#A89AFF" }}
        />{" "}
        Upcoming Events
      </h2>
      <div className="flex flex-col gap-2">
        {[
          {
            name: "Synthwave Saturday",
            date: "Sat, Feb 3 · 9PM",
            host: "Marcus W.",
          },
          {
            name: "Jazz Night Live",
            date: "Sun, Feb 4 · 8PM",
            host: "Dmitri S.",
          },
        ].map((ev) => (
          <div
            key={ev.name}
            className="p-3 rounded-xl"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
            }}
          >
            <div className="text-sm font-semibold text-white">{ev.name}</div>
            <div
              className="text-xs mt-0.5"
              style={{ color: "var(--muted-foreground)" }}
            >
              {ev.date}
            </div>
            <div
              className="text-[10px] mt-0.5"
              style={{ color: "var(--muted-foreground)" }}
            >
              by {ev.host}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UpcomingEvents;
