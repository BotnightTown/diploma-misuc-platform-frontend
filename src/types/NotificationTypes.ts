import { Member } from "./UserTypes";

export interface AppNotification {
  id: string;
  type:
    | "friend_joined"
    | "room_invite"
    | "liked_track"
    | "new_follower"
    | "friend_request"
    | "mention"
    | "reaction";
  fromUser: { name: string; avatar: string };
  content: string;
  roomName?: string;
  minutesAgo: number;
  read: boolean;
}
