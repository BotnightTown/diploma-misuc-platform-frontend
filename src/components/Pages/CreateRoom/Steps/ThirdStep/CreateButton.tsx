"use client";

import { useCreateRoomContext } from "@/context/CreateRoomContext";
import { Radio } from "lucide-react";

const CreateButton = () => {
  const { setStep, handleCreate, creating, currentAccent, createError } = useCreateRoomContext();
  return (
    <>
      {createError && (
        <p
          className="text-sm text-red-400"
          role="alert"
        >
          {createError}
        </p>
      )}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setStep(1)}
          className="px-5 py-3 rounded-xl text-sm font-semibold transition-all hover:opacity-80 cursor-pointer"
          style={{
            background: "var(--secondary)",
            color: "var(--muted-foreground)",
          }}
        >
          Back
        </button>
        <button
          onClick={handleCreate}
          disabled={creating}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-white transition-all hover:opacity-90 hover:scale-[1.01] disabled:opacity-60 disabled:scale-100 cursor-pointer"
          style={{
            background: `linear-gradient(135deg, ${currentAccent}, #FF4D8D)`,
            fontFamily: "Plus Jakarta Sans, sans-serif",
            fontSize: "15px",
          }}
        >
          {creating ? (
            <>
              <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              Creating your room…
            </>
          ) : (
            <>
              <Radio size={16} /> Go Live Now
            </>
          )}
        </button>
      </div>
    </>
  );
};

export default CreateButton;
