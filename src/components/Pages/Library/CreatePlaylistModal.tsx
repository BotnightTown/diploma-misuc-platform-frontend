"use client";

import { useState } from "react";
import { X, ImagePlus, Globe, Lock } from "lucide-react";

interface CreatePlaylistModalProps {
  open: boolean;
  onClose: () => void;
  onCreate: (data: { title: string; description: string; is_public: boolean }) => Promise<void>;
}

export default function CreatePlaylistModal({ open, onClose, onCreate }: CreatePlaylistModalProps) {
  const [title, setTitle] = useState("My Playlist");
  const [description, setDescription] = useState("");
  const [isPublic, setIsPublic] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const handleSubmit = async () => {
    if (!title.trim()) return;
    setSubmitting(true);
    try {
      await onCreate({ title: title.trim(), description: description.trim(), is_public: isPublic });
      onClose();
      setTitle("My Playlist");
      setDescription("");
      setIsPublic(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.6)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl p-6"
        style={{ background: "var(--card)", border: "1px solid var(--border)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h2
            className="text-lg font-extrabold text-white"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            Create playlist
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 cursor-pointer"
            style={{ color: "var(--muted-foreground)" }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex gap-4 mb-5">
          <button
            className="w-24 h-24 rounded-xl shrink-0 flex flex-col items-center justify-center gap-1 transition-colors hover:opacity-80 cursor-pointer"
            style={{ background: "var(--secondary)", border: "1px dashed var(--border)" }}
          >
            <ImagePlus
              size={20}
              style={{ color: "var(--muted-foreground)" }}
            />
            <span
              className="text-[9px]"
              style={{ color: "var(--muted-foreground)" }}
            >
              Cover
            </span>
          </button>

          <div className="flex-1 flex flex-col gap-3">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Playlist name"
              className="w-full px-3 py-2 rounded-lg text-sm text-white outline-none"
              style={{ background: "var(--secondary)", border: "1px solid var(--border)" }}
            />
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add an optional description"
              rows={2}
              className="w-full px-3 py-2 rounded-lg text-sm text-white outline-none resize-none"
              style={{ background: "var(--secondary)", border: "1px solid var(--border)" }}
            />
          </div>
        </div>

        <div
          className="flex items-center justify-between p-3 rounded-xl mb-6"
          style={{ background: "var(--secondary)" }}
        >
          <div className="flex items-center gap-2">
            {isPublic ? (
              <Globe
                size={15}
                style={{ color: "#21CDC3" }}
              />
            ) : (
              <Lock
                size={15}
                style={{ color: "var(--muted-foreground)" }}
              />
            )}
            <span className="text-sm text-white">{isPublic ? "Public" : "Private"}</span>
          </div>
          <button
            onClick={() => setIsPublic((v) => !v)}
            className="w-10 h-5.5 rounded-full relative transition-colors cursor-pointer"
            style={{ background: isPublic ? "var(--primary)" : "rgba(255,255,255,0.15)" }}
          >
            <span
              className="absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white transition-all"
              style={{ left: isPublic ? "20px" : "2px" }}
            />
          </button>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!title.trim() || submitting}
          className="w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
          style={{ background: "var(--primary)" }}
        >
          {submitting ? "Creating..." : "Create"}
        </button>
      </div>
    </div>
  );
}
