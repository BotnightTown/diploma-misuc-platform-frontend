import { useFriendsContext } from "@/context/FriendsContext";
import { Headphones, Users } from "lucide-react";
import { FriendRow } from "./FriendRow";

const FriendsTabs = () => {
  const { tab, requests, listening, query, friends, online } = useFriendsContext();

  return (
    <>
      {tab === "requests" ? (
        <div className="flex flex-col gap-3">
          <div
            className="text-xs font-semibold mb-2"
            style={{ color: "var(--muted-foreground)" }}
          >
            PENDING REQUESTS
          </div>
          {requests.map((r) => (
            <div
              key={r.id}
              className="flex items-center gap-4 p-4 rounded-xl"
              style={{ background: "var(--card)", border: "1px solid var(--border)" }}
            >
              <img
                src={r.avatar}
                alt={r.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="text-sm font-semibold text-white">{r.name}</div>
                <div
                  className="text-xs"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  {r.mutualFriends} mutual friends
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  className="px-4 py-1.5 rounded-full text-xs font-semibold text-white cursor-pointer"
                  style={{ background: "var(--primary)" }}
                >
                  Accept
                </button>
                <button
                  className="px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
                  style={{ background: "var(--secondary)", color: "var(--muted-foreground)" }}
                >
                  Ignore
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {listening.length > 0 && tab !== "online" && (
            <>
              <div
                className="text-xs font-semibold mb-2 flex items-center gap-2"
                style={{ color: "var(--muted-foreground)" }}
              >
                <Headphones size={11} /> LISTENING NOW — {listening.length}
              </div>
              {listening
                .filter((f) => !query || f.name.toLowerCase().includes(query.toLowerCase()))
                .map((friend) => (
                  <FriendRow
                    key={friend.id}
                    friend={friend as any}
                    // onJoinRoom={onJoinRoom}
                  />
                ))}
              <div
                className="text-xs font-semibold mt-4 mb-2 flex items-center gap-2"
                style={{ color: "var(--muted-foreground)" }}
              >
                <Users size={11} /> ONLINE — {online.filter((f) => f.status === "online").length}
              </div>
            </>
          )}
          {(tab === "all" ? friends : online)
            .filter((f) => f.status !== "listening")
            .map((friend) => (
              <FriendRow
                key={friend.id}
                friend={friend as any}
                // onJoinRoom={onJoinRoom}
              />
            ))}
        </div>
      )}
    </>
  );
};

export default FriendsTabs;
