"use client";
import { useCreateRoomContext } from "@/context/CreateRoomContext";
import Label from "../Label";
import { Check, Globe, Lock } from "lucide-react";

const Visibility = () => {
  const { isPublic, setIsPublic, currentAccent } = useCreateRoomContext();
  return (
    <section>
      <Label>Visibility</Label>
      <div className="grid grid-cols-2 gap-3">
        {[
          { val: true, icon: Globe, title: "Public", desc: "Anyone can discover and join" },
          { val: false, icon: Lock, title: "Private", desc: "Only people with an invite link" },
        ].map(({ val, icon: Icon, title, desc }) => (
          <button
            key={title}
            onClick={() => setIsPublic(val)}
            className="flex items-start gap-3 p-4 rounded-xl text-left transition-all cursor-pointer"
            style={{
              background: isPublic === val ? `${currentAccent}15` : "var(--card)",
              border: `1px solid ${isPublic === val ? currentAccent + "50" : "var(--border)"}`,
            }}
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
              style={{ background: isPublic === val ? `${currentAccent}25` : "var(--secondary)" }}
            >
              <Icon
                size={15}
                style={{ color: isPublic === val ? currentAccent : "var(--muted-foreground)" }}
              />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">{title}</div>
              <div
                className="text-xs mt-0.5"
                style={{ color: "var(--muted-foreground)" }}
              >
                {desc}
              </div>
            </div>
            {isPublic === val && (
              <div
                className="ml-auto shrink-0 w-4 h-4 rounded-full flex items-center justify-center"
                style={{ background: currentAccent }}
              >
                <Check
                  size={10}
                  className="text-white"
                />
              </div>
            )}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Visibility;
