import { Member } from "./UserTypes";

export type AppNotification = {
  id: string;
  type: "room_invite" | "friend_request" | "mention" | "reaction" | "new_follower";
  fromUser: Member;
  content: string;
  minutesAgo: number;
  read: boolean;
  roomName?: string;
};
