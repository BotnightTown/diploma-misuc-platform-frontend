"use client";
import { useEffect, useState } from "react";
import { useCreateRoomContext } from "@/context/CreateRoomContext";
import Label from "../Label";
import { Globe, Lock } from "lucide-react";

const LivePreview = () => {
  const {
    selectedCover,
    isPublic,
    name,
    description,
    selectedGenres,
    currentAccent,
    customCoverFile,
  } = useCreateRoomContext();

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!customCoverFile) {
      setPreviewUrl(null);
      return;
    }

    const url = URL.createObjectURL(customCoverFile);
    setPreviewUrl(url);

    return () => URL.revokeObjectURL(url);
  }, [customCoverFile]);

  return (
    <section>
      <Label>Preview</Label>
      <div
        className="rounded-2xl overflow-hidden"
        style={{ border: "1px solid var(--border)" }}
      >
        <div
          className="h-28 relative bg-cover bg-center"
          style={
            previewUrl
              ? { backgroundImage: `url(${previewUrl})` }
              : { background: selectedCover.value }
          }
        >
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.6) 100%)",
            }}
          />
          <div className="absolute bottom-3 left-4 flex items-center gap-2">
            <div
              className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-semibold"
              style={{
                background: "rgba(34,197,94,0.2)",
                color: "#22C55E",
                border: "1px solid rgba(34,197,94,0.3)",
              }}
            >
              <span
                className="live-dot w-1.5 h-1.5 rounded-full inline-block"
                style={{ background: "#22C55E" }}
              />
              LIVE
            </div>
            {isPublic ? (
              <Globe
                size={12}
                className="text-white/60"
              />
            ) : (
              <Lock
                size={12}
                className="text-white/60"
              />
            )}
          </div>
        </div>
        <div
          className="p-4"
          style={{ background: "var(--card)" }}
        >
          <div
            className="font-bold text-white mb-0.5"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            {name || <span style={{ color: "var(--muted-foreground)" }}>Your room name…</span>}
          </div>
          <div
            className="text-xs mb-3"
            style={{ color: "var(--muted-foreground)" }}
          >
            {description || "No description yet"}
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {selectedGenres.length > 0 ? (
              selectedGenres.map((g) => (
                <span
                  key={g}
                  className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                  style={{ background: `${currentAccent}20`, color: currentAccent }}
                >
                  {g}
                </span>
              ))
            ) : (
              <span
                className="text-[10px]"
                style={{ color: "var(--muted-foreground)" }}
              >
                No genres selected
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LivePreview;
