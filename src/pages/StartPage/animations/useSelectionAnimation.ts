import { useEffect } from "react";
import gsap from "gsap";

export const useSelectionAnimation = (selectedHexKey: string | null) => {
  useEffect(() => {
    if (!selectedHexKey) return;

    if (selectedHexKey === "grass-2") {
      gsap.fromTo(
        ".play-btn",
        { opacity: 0 },
        { opacity: 1, delay: 1, duration: 0.5, ease: "power2.out" }
      );

      gsap.fromTo(
        ".selection",
        { opacity: 0 },
        { opacity: 1, delay: 1, duration: 0.9, ease: "bounce.out" }
      );

      gsap.fromTo(
        ".horse-character",
        { y: -140, rotation: -20, opacity: 0 },
        {
          y: -28,
          x: 8,
          rotation: 8,
          opacity: 1,
          delay: 1,
          duration: 0.9,
          ease: "bounce.out",
        }
      );
    }
  }, [selectedHexKey]);
};
