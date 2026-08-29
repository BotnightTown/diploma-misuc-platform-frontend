import { Globe } from "lucide-react";

const HeaderHome = () => {
  return (
    <div className="mb-8">
      <div
        className="flex items-center gap-2 text-xs font-semibold tracking-widest uppercase mb-2"
        style={{ color: "var(--muted-foreground)" }}
      >
        <Globe size={12} />
        <span>Live right now</span>
      </div>
      <h1
        className="text-3xl font-extrabold text-white mb-1"
        style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
      >
        What's Playing
      </h1>
      <p
        className="text-sm"
        style={{ color: "var(--muted-foreground)" }}
      >
        Join a room, listen together, discover new music
      </p>
    </div>
  );
};

export default HeaderHome;
