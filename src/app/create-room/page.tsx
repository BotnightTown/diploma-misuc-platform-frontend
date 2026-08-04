"use client";
import CreateRoomHeader from "@/components/Pages/CreateRoom/CreateRoomHeader";
import StepIndicator from "@/components/Pages/CreateRoom/StepIndicator";
import CoverPicker from "@/components/Pages/CreateRoom/Steps/FirstStep/CoverPicker";
import Description from "@/components/Pages/CreateRoom/Steps/FirstStep/Description";
import Genre from "@/components/Pages/CreateRoom/Steps/FirstStep/Genre";
import LivePreview from "@/components/Pages/CreateRoom/Steps/FirstStep/LivePreview";
import RoomName from "@/components/Pages/CreateRoom/Steps/FirstStep/RoomName";
import StepFooter from "@/components/Pages/CreateRoom/Steps/FirstStep/StepFooter";
import Visibility from "@/components/Pages/CreateRoom/Steps/FirstStep/Visibility";
import { useCreateRoomContext } from "@/context/CreateRoomContext";

const CreateRoomPage = () => {
  // const currentAccent = selectedCover.accent;
  const { step, currentAccent, name, canProceedStep1, setNameError, setStep } =
    useCreateRoomContext();
  return (
    <div
      className="min-h-screen pb-12"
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
      </div>
    </div>
  );
};

export default CreateRoomPage;
