"use client";

import { Play, Pause } from "lucide-react";

interface PlayButtonProps {
  isPlaying: boolean;
  onClick: () => void;
  size?: "sm" | "md" | "lg";
  variant?: "overlay" | "solid";
}

const sizeMap = {
  sm: "h-8 w-8",
  md: "h-11 w-11",
  lg: "h-14 w-14",
};

export default function PlayButton({
  isPlaying,
  onClick,
  size = "md",
  variant = "overlay",
}: PlayButtonProps) {
  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
      }}
      aria-label={isPlaying ? "Пауза" : "Відтворити"}
      className={`flex items-center justify-center rounded-full bg-accent text-bg shadow-soft transition-transform hover:scale-105 hover:bg-accent-hover ${sizeMap[size]} ${
        variant === "overlay"
          ? "opacity-0 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100"
          : ""
      } transition-all`}
    >
      {isPlaying ? (
        <Pause className="h-[45%] w-[45%] fill-bg" />
      ) : (
        <Play className="h-[45%] w-[45%] translate-x-[1px] fill-bg" />
      )}
    </button>
  );
}
