import { CoverPalette } from "@/lib/types";

interface VinylCoverProps {
  palette: CoverPalette;
  className?: string;
  rounded?: string;
}

export default function VinylCover({
  palette,
  className = "",
  rounded = "rounded-xl",
}: VinylCoverProps) {
  return (
    <div
      className={`vinyl-cover ${rounded} ${className}`}
      style={{
        background: `linear-gradient(155deg, ${palette[0]}, ${palette[1]})`,
      }}
      aria-hidden
    />
  );
}
