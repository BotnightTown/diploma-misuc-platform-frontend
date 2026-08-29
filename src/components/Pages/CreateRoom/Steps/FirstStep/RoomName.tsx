"use client";
import { Radio } from "lucide-react";
import Label from "../Label";
import { useCreateRoomContext } from "@/context/CreateRoomContext";

const RoomName = () => {
  const { name, setName, nameError, setNameError, currentAccent } = useCreateRoomContext();
  return (
    <section>
      <Label required>Room Name</Label>
      <div
        className="flex items-center gap-3 rounded-xl px-4 py-3"
        style={{
          background: "var(--card)",
          border: `1px solid ${nameError ? "#EF4444" : name.length > 0 ? currentAccent + "60" : "var(--border)"}`,
          transition: "border-color 0.2s",
        }}
      >
        <Radio
          size={16}
          style={{ color: "var(--muted-foreground)" }}
          className="shrink-0"
        />
        <input
          type="text"
          value={name}
          maxLength={50}
          onChange={(e) => {
            setName(e.target.value);
            setNameError("");
          }}
          placeholder="e.g. Synthwave Sunset, Late Night Jazz…"
          className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-[#7C7C87]"
        />
        <span
          className="text-xs shrink-0"
          style={{ color: "var(--muted-foreground)" }}
        >
          {name.length}/50
        </span>
      </div>
      {nameError && (
        <p
          className="text-xs mt-1.5"
          style={{ color: "#EF4444" }}
        >
          {nameError}
        </p>
      )}
    </section>
  );
};

export default RoomName;
