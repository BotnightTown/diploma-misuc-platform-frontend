"use client";

import { createContext, useContext } from "react";

interface ActiveRoomQueueContextType {
  activeRoomId: number | null;
  activeRoomTitle: string | null;
  addToQueue: (trackId: number) => boolean;
}

// Провайдер для цього контексту треба підняти в root layout.tsx,
// тримаючи там же WS-з'єднання поточної кімнати (як міні-плеєр),
// щоб черга лишалась доступною при навігації по інших сторінках.
export const ActiveRoomQueueContext = createContext<ActiveRoomQueueContextType | null>(null);

export function useActiveRoomQueue() {
  const ctx = useContext(ActiveRoomQueueContext);
  if (!ctx) {
    // не кидаємо помилку — бібліотека має працювати і без активної кімнати,
    // просто кнопка "додати в чергу" буде задизейблена
    return { activeRoomId: null, activeRoomTitle: null, addToQueue: () => false };
  }
  return ctx;
}
