import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import type { RefObject } from "react";

export const useHexGridAnimation = (
  containerRef: RefObject<HTMLElement | null>
) => {
  useGSAP(
    () => {
      gsap.fromTo(
        ".hex-button",
        {
          scale: 0.3,
          rotation: () => Math.random() * 40 - 20,
          y: 80,
          opacity: 0,
        },
        {
          scale: 1,
          rotation: 0,
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: { amount: 0.6, from: "center" },
          ease: "back.out(1.4)",
        }
      );
    },
    { scope: containerRef }
  );
};
