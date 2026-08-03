import { Star } from "lucide-react";

const TOP_ARTISTS = [
  {
    name: "M83",
    plays: 124,
    img: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=80&h=80&fit=crop&auto=format",
  },
  {
    name: "The xx",
    plays: 98,
    img: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=80&h=80&fit=crop&auto=format",
  },
  {
    name: "Kendrick Lamar",
    plays: 87,
    img: "https://images.unsplash.com/photo-1547149200-0abdfa3c2e9f?w=80&h=80&fit=crop&auto=format",
  },
  {
    name: "Phoebe Bridgers",
    plays: 74,
    img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=80&h=80&fit=crop&auto=format",
  },
  {
    name: "Avicii",
    plays: 62,
    img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=80&h=80&fit=crop&auto=format",
  },
];

const TopArtist = () => {
  return (
    <section>
      <h2
        className="text-sm font-bold text-white mb-4 flex items-center gap-2"
        style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
      >
        <Star
          size={15}
          style={{ color: "#F59E0B" }}
        />{" "}
        Top Artists This Month
      </h2>
      <div className="flex flex-col gap-2">
        {TOP_ARTISTS.map((artist, i) => (
          <div
            key={artist.name}
            className="flex items-center gap-3 p-3 rounded-xl"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
            }}
          >
            <span
              className="text-xs font-bold w-4 tabular-nums"
              style={{ color: "var(--muted-foreground)" }}
            >
              {i + 1}
            </span>
            <img
              src={artist.img}
              alt={artist.name}
              className="w-10 h-10 rounded-xl object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-white">{artist.name}</div>
              <div
                className="text-xs"
                style={{ color: "var(--muted-foreground)" }}
              >
                {artist.plays} plays
              </div>
            </div>
            <div
              className="w-28 h-1.5 rounded-full overflow-hidden"
              style={{ background: "rgba(255,255,255,0.08)" }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${(artist.plays / 124) * 100}%`,
                  background: "linear-gradient(to right, #7C5CFF, #FF4D8D)",
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopArtist;
