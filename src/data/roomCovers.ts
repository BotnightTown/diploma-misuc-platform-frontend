export interface RoomCoverPreset {
  id: string;
  label: string;
  value: string;
  accent: string;
}

export const ROOM_COVER_PRESETS: RoomCoverPreset[] = [
  {
    id: "violet-pink",
    label: "Neon Dusk",
    value: "linear-gradient(135deg, #7C5CFF 0%, #FF4D8D 100%)",
    accent: "#7C5CFF",
  },
  {
    id: "cyan-blue",
    label: "Ocean Deep",
    value: "linear-gradient(135deg, #06B6D4 0%, #3B82F6 100%)",
    accent: "#06B6D4",
  },
  {
    id: "amber-orange",
    label: "Sunset Hour",
    value: "linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)",
    accent: "#F59E0B",
  },
  {
    id: "green-teal",
    label: "Forest Rave",
    value: "linear-gradient(135deg, #22C55E 0%, #06B6D4 100%)",
    accent: "#22C55E",
  },
  {
    id: "pink-rose",
    label: "Cherry Blossom",
    value: "linear-gradient(135deg, #FF4D8D 0%, #FB923C 100%)",
    accent: "#FF4D8D",
  },
  {
    id: "indigo-violet",
    label: "Midnight Run",
    value: "linear-gradient(135deg, #4F46E5 0%, #7C5CFF 100%)",
    accent: "#4F46E5",
  },
  {
    id: "dark-silver",
    label: "Monochrome",
    value: "linear-gradient(135deg, #374151 0%, #1F2937 100%)",
    accent: "#6B7280",
  },
  {
    id: "gold-amber",
    label: "Late Night Jazz",
    value: "linear-gradient(135deg, #B45309 0%, #F59E0B 100%)",
    accent: "#B45309",
  },
];

export const DEFAULT_ROOM_COVER_PRESET = ROOM_COVER_PRESETS[0];

export function getRoomCoverPreset(presetId: string | null | undefined) {
  return ROOM_COVER_PRESETS.find((preset) => preset.id === presetId) ?? DEFAULT_ROOM_COVER_PRESET;
}
