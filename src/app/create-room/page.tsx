"use client";
import CreateRoomHeader from "@/components/Pages/CreateRoom/CreateRoomHeader";
import StepIndicator from "@/components/Pages/CreateRoom/StepIndicator";
import CoverPicker from "@/components/Pages/CreateRoom/Steps/FirstStep/CoverPicker";
import Description from "@/components/Pages/CreateRoom/Steps/FirstStep/Description";
import Genre from "@/components/Pages/CreateRoom/Steps/FirstStep/Genre";
import LivePreview from "@/components/Pages/CreateRoom/Steps/FirstStep/LivePreview";
import RoomName from "@/components/Pages/CreateRoom/Steps/FirstStep/RoomName";
import StepFooter from "@/components/Pages/CreateRoom/Steps/StepFooter";
import Visibility from "@/components/Pages/CreateRoom/Steps/FirstStep/Visibility";
import { useCreateRoomContext } from "@/context/CreateRoomContext";
import QueuePermissions from "@/components/Pages/CreateRoom/Steps/SecondStep/QueuePermissions";
import SkipVoting from "@/components/Pages/CreateRoom/Steps/SecondStep/SkipVoting";
import MaxListeners from "@/components/Pages/CreateRoom/Steps/SecondStep/MaxListeners";
import Chat from "@/components/Pages/CreateRoom/Steps/SecondStep/Chat";
import Label from "@/components/Pages/CreateRoom/Steps/Label";
import { Sparkles, X } from "lucide-react";
import SearchComponent from "@/components/Pages/CreateRoom/Steps/ThirdStep/SearchComponent";
import FriendsList from "@/components/Pages/CreateRoom/Steps/ThirdStep/FriendsList";
import RoomSummary from "@/components/Pages/CreateRoom/Steps/ThirdStep/RoomSummary";
import CreateButton from "@/components/Pages/CreateRoom/Steps/ThirdStep/CreateButton";
import { MEMBERS } from "@/data/mockData";

const CreateRoomPage = () => {
  const {
    step,
    currentAccent,
    name,
    canProceedStep1,
    canProceedStep2,
    setNameError,
    setStep,
    invitedFriends,
    setInvitedFriends,
  } = useCreateRoomContext();
  return (
    <div
      className="min-h-screen pb-22"
      style={{ background: "var(--background)" }}
    >
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 50% 35% at 50% 0%, ${currentAccent}18 0%, transparent 70%)`,
          zIndex: 0,
        }}
      />
      <div className="relative z-10 max-w-2xl mx-auto px-6 py-8">
        <CreateRoomHeader />
        <StepIndicator />
        {step === 1 && (
          <div className="flex flex-col gap-8">
            <CoverPicker />
            <LivePreview />
            <RoomName />
            <Description />
            <Genre />
            <Visibility />
            <StepFooter
              onNext={() => {
                if (!canProceedStep1) {
                  if (!name.trim()) setNameError("Room name is required");
                } else setStep(2);
              }}
              disabled={!canProceedStep1}
              accent={currentAccent}
              label="Continue to Settings"
            />
          </div>
        )}
        {step === 2 && (
          <div className="flex flex-col gap-8">
            <QueuePermissions />
            <SkipVoting />
            <MaxListeners />
            <Chat />
            <StepFooter
              onBack={() => setStep(1)}
              onNext={() => setStep(3)}
              disabled={!canProceedStep2}
              accent={currentAccent}
              label="Continue to Invites"
            />
          </div>
        )}
        {step === 3 && (
          <div className="flex flex-col gap-8">
            <section>
              <Label icon={<Sparkles size={14} />}>Invite Friends</Label>
              <p
                className="text-xs mb-4"
                style={{ color: "var(--muted-foreground)" }}
              >
                Let your people know — they'll get a notification when the room goes live
              </p>
              <SearchComponent />
              <FriendsList />
              {invitedFriends.length > 0 && (
                <div
                  className="mt-4 p-3 rounded-xl flex items-center gap-3"
                  style={{
                    background: `${currentAccent}10`,
                    border: `1px solid ${currentAccent}35`,
                  }}
                >
                  <div className="flex -space-x-2 shrink-0">
                    {invitedFriends.slice(0, 4).map((id) => {
                      const m = MEMBERS.find((x) => x.id === id);
                      return m ? (
                        <img
                          key={id}
                          src={m.avatar}
                          alt={m.name}
                          className="w-7 h-7 rounded-full border-2 object-cover"
                          style={{ borderColor: "var(--card)" }}
                        />
                      ) : null;
                    })}
                  </div>
                  <span
                    className="text-sm font-medium"
                    style={{ color: currentAccent }}
                  >
                    {invitedFriends.length} friend
                    {invitedFriends.length !== 1 ? "s" : ""} will be notified
                  </span>
                  <button
                    onClick={() => setInvitedFriends([])}
                    className="ml-auto cursor-pointer"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
            </section>
            <RoomSummary />
            <CreateButton />
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateRoomPage;
