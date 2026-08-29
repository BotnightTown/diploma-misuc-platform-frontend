"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCreateRoomContext } from "@/context/CreateRoomContext";

const CreateRoomHeader = () => {
  const router = useRouter();
  const { step, setStep } = useCreateRoomContext();

  const handleBack = () => {
    if (step === 1) {
      router.push("/");
    } else {
      setStep((step - 1) as 1 | 2 | 3);
    }
  };

  return (
    <div className="flex items-center gap-4 mb-10">
      <button
        onClick={handleBack}
        className="p-2 rounded-xl transition-all hover:opacity-80 cursor-pointer"
        style={{ background: "var(--secondary)", color: "var(--muted-foreground)" }}
      >
        <ArrowLeft size={18} />
      </button>
      <div>
        <h1
          className="text-2xl font-extrabold text-white"
          style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
        >
          Create a Room
        </h1>
        <p
          className="text-sm"
          style={{ color: "var(--muted-foreground)" }}
        >
          Set up your listening space in seconds
        </p>
      </div>
    </div>
  );
};

export default CreateRoomHeader;
