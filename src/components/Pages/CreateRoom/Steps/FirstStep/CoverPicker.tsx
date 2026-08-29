"use client";
import { useCreateRoomContext } from "@/context/CreateRoomContext";
import Label from "../Label";
import { Check, Image } from "lucide-react";

const CoverPicker = () => {
  const { coverGradients, selectedCover, setSelectedCover, customCoverFile, setCustomCoverFile } =
    useCreateRoomContext();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCustomCoverFile(file);
    }
  };

  return (
    <section>
      <Label>Cover Art</Label>
      <div className="grid grid-cols-4 gap-3 mb-3">
        {coverGradients.map((g) => (
          <button
            key={g.id}
            onClick={() => {
              setSelectedCover(g);
              setCustomCoverFile(null);
            }}
            className="relative aspect-square rounded-xl overflow-hidden transition-all hover:scale-105 cursor-pointer duration-300"
            style={{
              background: g.value,
              outline:
                !customCoverFile && selectedCover.id === g.id ? `3px solid ${g.accent}` : "none",
              outlineOffset: "3px",
            }}
          >
            {!customCoverFile && selectedCover.id === g.id && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                  <Check
                    size={12}
                    className="text-white"
                  />
                </div>
              </div>
            )}
            <div className="absolute bottom-1.5 left-0 right-0 text-center text-[9px] font-semibold text-white/70">
              {g.label}
            </div>
          </button>
        ))}
      </div>
      <label
        className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium w-full justify-center transition-all hover:opacity-80 cursor-pointer"
        style={{
          background: "var(--secondary)",
          color: "var(--muted-foreground)",
          border: "1px dashed var(--border)",
          display: "flex",
        }}
      >
        <Image size={13} />
        {customCoverFile ? customCoverFile.name : "Upload custom image"}
        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>
    </section>
  );
};

export default CoverPicker;
