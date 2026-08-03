import { Crown } from "lucide-react";

const ProfileHero = () => {
  return (
    <div
      className="relative rounded-2xl overflow-hidden mb-8 p-8"
      style={{
        background: "linear-gradient(135deg, rgba(124,92,255,0.18) 0%, var(--card) 60%)",
        border: "1px solid rgba(124,92,255,0.2)",
      }}
    >
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "radial-gradient(circle at 80% 20%, #7C5CFF 0%, transparent 60%)",
        }}
      />
      <div className="relative flex items-start gap-6">
        <div className="relative shrink-0">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&auto=format"
            alt="Alex Chen"
            className="w-24 h-24 rounded-2xl object-cover"
            style={{ boxShadow: "0 0 40px rgba(124,92,255,0.35)" }}
          />
          <div
            className="absolute -bottom-2 -right-2 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold"
            style={{ background: "#F59E0B", color: "#000" }}
          >
            <Crown size={10} /> Host
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h1
                className="text-2xl font-extrabold text-white mb-0.5"
                style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
              >
                Alex Chen
              </h1>
              <p
                className="text-sm"
                style={{ color: "var(--muted-foreground)" }}
              >
                @alexchen · Member since Jan 2024
              </p>
              <p className="text-sm text-white mt-2 max-w-md opacity-80">
                Electronic music enthusiast, part-time DJ, full-time listener. Building playlists
                one room at a time 🎵
              </p>
            </div>
            <button
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all hover:opacity-80 cursor-pointer"
              style={{
                background: "rgba(124,92,255,0.2)",
                color: "#A89AFF",
                border: "1px solid rgba(124,92,255,0.35)",
              }}
            >
              Edit Profile
            </button>
          </div>
          <div className="flex items-center gap-6 mt-4">
            {[
              ["184", "Following"],
              ["2,341", "Followers"],
              ["47", "Rooms Hosted"],
              ["1,209", "Hours Listened"],
            ].map(([value, label]) => (
              <div key={label}>
                <div className="text-base font-bold">{value}</div>
                <div
                  className="text-xs"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {label}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {["Synthwave", "Lo-Fi", "Ambient", "Electronic", "Indie"].map((g) => (
              <span
                key={g}
                className="px-2.5 py-1 rounded-full text-xs font-medium"
                style={{ background: "rgba(124,92,255,0.15)", color: "#A89AFF" }}
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHero;
