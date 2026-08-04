import { Music, Radio, Users } from "lucide-react";
import { ROOMS } from "../../../../mock/src/data/mockData";

const HostedRooms = () => {
  return (
    <section>
      <h2
        className="text-sm font-bold text-white mb-4 flex items-center gap-2"
        style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
      >
        <Radio
          size={15}
          style={{ color: "#22C55E" }}
        />{" "}
        Hosted Rooms
      </h2>
      <div className="grid grid-cols-2 gap-3">
        {ROOMS.slice(0, 2).map((room) => (
          <div
            key={room.id}
            className="p-4 rounded-xl"
            style={{
              background: "var(--card)",
              border: "1px solid var(--border)",
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <img
                src={room.coverUrl}
                alt=""
                className="w-8 h-8 rounded-lg object-cover"
              />
              <div className="min-w-0">
                <div className="text-sm font-semibold text-white truncate">{room.name}</div>
                <div
                  className="text-xs"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {room.genre}
                </div>
              </div>
            </div>
            <div
              className="flex gap-3 text-xs"
              style={{ color: "var(--muted-foreground)" }}
            >
              <span className="flex items-center gap-1">
                <Users size={10} />
                {room.listeners}
              </span>
              <span className="flex items-center gap-1">
                <Music size={10} />
                12 songs
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HostedRooms;
