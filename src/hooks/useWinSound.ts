import { useEffect, useRef } from "react";

export const useWinSound = (play: boolean) => {
  const winSoundRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!play) return;

    const winSound = winSoundRef.current;
    if (!winSound) return;

    winSound.currentTime = 0;
    winSound.play().catch((e) => console.error("Win sound play failed:", e));
  }, [play]);

  return { winSoundRef };
};
