import { useFriendsContext } from "@/context/FriendsContext";
import { FriendRow } from "./FriendRow";

const FriendsTabs = () => {
  const { friends, loading, error } = useFriendsContext();

  if (error) return <p className="text-sm text-red-400" role="alert">{error}</p>;
  if (loading) return <p className="text-sm text-muted-foreground" role="status">Loading friends…</p>;
  if (friends.length === 0) {
    return <p className="text-sm text-muted-foreground">No mutual follows found.</p>;
  }

  return (
    <div className="flex flex-col gap-2">
      {friends.map((friend) => <FriendRow key={friend.id} friend={friend} />)}
    </div>
  );
};

export default FriendsTabs;
