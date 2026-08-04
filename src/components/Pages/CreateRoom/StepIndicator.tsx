"use client";

import { useCreateRoomContext } from "@/context/CreateRoomContext";
import { Check } from "lucide-react";

const StepIndicator = () => {
  const { step } = useCreateRoomContext();
  return (
    <div className="flex items-center gap-3 mb-10">
      {(["Room Setup", "Settings", "Invite Friends"] as const).map((label, i) => {
        const n = (i + 1) as 1 | 2 | 3;
        const done = step > n;
        const active = step === n;
        return (
          <div
            key={label}
            className="flex items-center gap-3 flex-1"
          >
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all"
                style={{
                  background: done ? "#22C55E" : active ? "var(--primary)" : "var(--secondary)",
                  color: done || active ? "white" : "var(--muted-foreground)",
                }}
              >
                {done ? <Check size={13} /> : n}
              </div>
              <span
                className="text-sm font-medium hidden sm:block"
                style={{ color: active ? "white" : "var(--muted-foreground)" }}
              >
                {label}
              </span>
            </div>
            {i < 2 && (
              <div
                className="flex-1 h-px"
                style={{ background: done ? "#22C55E50" : "var(--border)" }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StepIndicator;
