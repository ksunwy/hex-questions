import { useRef } from "react";

export const useClickSound = () => {
  const clickSoundRef = useRef<HTMLAudioElement>(null);

  const playClickSound = () => {
    const clickSound = clickSoundRef.current;
    if (!clickSound) return;

    clickSound.currentTime = 0;
    clickSound.play().catch((e) => console.error("Click sound play failed:", e));
  };

  return { clickSoundRef, playClickSound };
};
