"use client";
import { Users } from "lucide-react";
import Label from "../Label";
import { useCreateRoomContext } from "@/context/CreateRoomContext";

const MaxListeners = () => {
  const { maxListeners, setMaxListeners, currentAccent } = useCreateRoomContext();
  return (
    <section>
      <Label icon={<Users size={14} />}>Listener Limit</Label>
      <p
        className="text-xs mb-4"
        style={{ color: "var(--muted-foreground)" }}
      >
        Set the maximum number of participants (10–500, including the host)
      </p>
      <div className="flex gap-2 flex-wrap">
        {[10, 25, 50, 100, 250, 500].map((n) => (
          <button
            key={String(n)}
            onClick={() => setMaxListeners(n)}
            className="px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer"
            style={{
              background: maxListeners === n ? currentAccent : "var(--secondary)",
              color: maxListeners === n ? "white" : "var(--secondary-foreground)",
            }}
          >
            {n}
          </button>
        ))}
      </div>
    </section>
  );
};

export default MaxListeners;
