import Badges from "@/components/Profile/Badges";
import HostedRooms from "@/components/Profile/HostedRooms";
import ListeningActivity from "@/components/Profile/ListeningActivity";
import ProfileHero from "@/components/Profile/ProfileHero";
import Reputation from "@/components/Profile/Reputation";
import TopArtist from "@/components/Profile/TopArtist";
import UpcomingEvents from "@/components/Profile/UpcomingEvents";

const ProfilePage = () => {
  return (
    <div className="px-8 py-8 pb-32">
      <ProfileHero />
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 flex flex-col gap-6">
          <ListeningActivity />
          <TopArtist />
          <HostedRooms />
        </div>
        <div className="flex flex-col gap-6">
          <Badges />
          <Reputation />
          <UpcomingEvents />
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
