"use client";
import { useCreateRoomContext } from "@/context/CreateRoomContext";
import Label from "../Label";

const Description = () => {
  const { description, setDescription } = useCreateRoomContext();
  return (
    <section>
      <Label>
        Description{" "}
        <span
          className="font-normal"
          style={{ color: "var(--muted-foreground)" }}
        >
          (optional)
        </span>
      </Label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        maxLength={200}
        rows={3}
        placeholder="What's the vibe? What are you playing tonight?"
        className="w-full rounded-xl px-4 py-3 text-sm text-white outline-none resize-none"
        style={{ background: "var(--card)", border: "1px solid var(--border)", color: "white" }}
      />
      <div className="flex justify-end mt-1">
        <span
          className="text-xs"
          style={{ color: "var(--muted-foreground)" }}
        >
          {description.length}/200
        </span>
      </div>
    </section>
  );
};

export default Description;
