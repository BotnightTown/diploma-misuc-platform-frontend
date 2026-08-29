"use client";

import Equalizer from "@/components/media/Equalizer";
import { useRoomContext } from "@/context/RoomContext";

const EqualizerComponent = () => {
  const { accentColor, isPlaying } = useRoomContext();

  return (
    <div className="flex justify-center">
      <Equalizer
        size="lg"
        color={accentColor}
        paused={!isPlaying}
      />
    </div>
  );
};

export default EqualizerComponent;
