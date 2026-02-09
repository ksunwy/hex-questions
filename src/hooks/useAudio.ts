import { useEffect, useRef, useState } from "react";

export const useAudio = (src: string, play: boolean) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [userInteracted, setUserInteracted] = useState<boolean>(false);

  const handleUserInteraction = () => {
    setUserInteracted(true);
    document.removeEventListener("click", handleUserInteraction);
    document.removeEventListener("keydown", handleUserInteraction);
  };

  useEffect(() => {
    document.addEventListener("click", handleUserInteraction);
    document.addEventListener("keydown", handleUserInteraction);

    return () => {
      document.removeEventListener("click", handleUserInteraction);
      document.removeEventListener("keydown", handleUserInteraction);
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !userInteracted) return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        audio.pause();
      } else if (play) {
        audio.play().catch((e) => console.error("Audio play failed:", e));
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    if (play) {
      audio.volume = 0;
      audio.play().catch((e) => console.error("Audio play failed:", e));
      const fadeIn = setInterval(() => {
        if (audio.volume < 0.7) {
          audio.volume += 0.05;
        } else {
          clearInterval(fadeIn);
        }
      }, 100);
      return () => {
        clearInterval(fadeIn);
        document.removeEventListener("visibilitychange", handleVisibilityChange);
      };
    } else {
      const fadeOut = setInterval(() => {
        if (audio.volume > 0.05) {
          audio.volume -= 0.05;
        } else {
          audio.pause();
          clearInterval(fadeOut);
        }
      }, 100);
      return () => {
        clearInterval(fadeOut);
        document.removeEventListener("visibilitychange", handleVisibilityChange);
      };
    }
  }, [play, src, userInteracted]);

  return { audioRef, setUserInteracted };
};
