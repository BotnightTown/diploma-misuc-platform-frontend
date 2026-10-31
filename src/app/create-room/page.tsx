"use client";
import CreateRoomHeader from "@/components/Pages/CreateRoom/CreateRoomHeader";
import StepIndicator from "@/components/Pages/CreateRoom/StepIndicator";
import CoverPicker from "@/components/Pages/CreateRoom/Steps/FirstStep/CoverPicker";
import Description from "@/components/Pages/CreateRoom/Steps/FirstStep/Description";
import Genre from "@/components/Pages/CreateRoom/Steps/FirstStep/Genre";
import LivePreview from "@/components/Pages/CreateRoom/Steps/FirstStep/LivePreview";
import RoomName from "@/components/Pages/CreateRoom/Steps/FirstStep/RoomName";
import StepFooter from "@/components/Pages/CreateRoom/Steps/StepFooter";
import { useCreateRoomContext } from "@/context/CreateRoomContext";
import QueuePermissions from "@/components/Pages/CreateRoom/Steps/SecondStep/QueuePermissions";
import SkipVoting from "@/components/Pages/CreateRoom/Steps/SecondStep/SkipVoting";
import MaxListeners from "@/components/Pages/CreateRoom/Steps/SecondStep/MaxListeners";
import Chat from "@/components/Pages/CreateRoom/Steps/SecondStep/Chat";
import RoomSummary from "@/components/Pages/CreateRoom/Steps/ThirdStep/RoomSummary";
import CreateButton from "@/components/Pages/CreateRoom/Steps/ThirdStep/CreateButton";

const CreateRoomPage = () => {
  const {
    step,
    currentAccent,
    name,
    canProceedStep1,
    selectedGenres,
    createError,
    setCreateError,
    setNameError,
    setStep,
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
            <StepFooter
              onNext={() => {
                if (!name.trim() || name.trim().length < 2) {
                  setNameError("Room name must contain at least 2 characters");
                  return;
                }
                setNameError("");
                if (selectedGenres.length === 0) {
                  setCreateError("Select at least one genre");
                  return;
                }
                if (createError) {
                  setCreateError(null);
                }
                setStep(2);
              }}
              disabled={!canProceedStep1}
              accent={currentAccent}
              label="Continue to Settings"
            />
            {createError && (
              <p
                className="text-sm text-red-400"
                role="alert"
              >
                {createError}
              </p>
            )}
          </div>
        )}
        {step === 2 && (
          <div className="flex flex-col gap-8">
            <QueuePermissions />
            <SkipVoting />
            <MaxListeners />
            <Chat />
            <RoomSummary />
            <CreateButton />
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateRoomPage;
