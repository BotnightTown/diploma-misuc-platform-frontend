"use client";
import { useCreateRoomContext } from "@/context/CreateRoomContext";
import Label from "../Label";
import { Check, Image as ImageIcon } from "lucide-react";

const CoverPicker = () => {
  const {
    coverGradients,
    selectedCover,
    setSelectedCover,
    customCoverFile,
    setCustomCoverFile,
    setCustomCoverPreview,
    coverError,
    setCoverError,
  } = useCreateRoomContext();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setCoverError("Cover image must be JPEG, PNG, or WebP");
      e.currentTarget.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setCoverError("Cover image must be 5 MB or smaller");
      e.currentTarget.value = "";
      return;
    }
    setCoverError("");
    setCustomCoverPreview(URL.createObjectURL(file));
    setCustomCoverFile(file);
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
              setCustomCoverPreview(null);
              setCoverError("");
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
        <ImageIcon size={13} />
        {customCoverFile ? customCoverFile.name : "Upload custom image (JPEG, PNG, WebP; max 5 MB)"}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={handleFileChange}
        />
      </label>
      {coverError && (
        <p
          className="mt-2 text-xs text-red-400"
          role="alert"
        >
          {coverError}
        </p>
      )}
    </section>
  );
};

export default CoverPicker;
