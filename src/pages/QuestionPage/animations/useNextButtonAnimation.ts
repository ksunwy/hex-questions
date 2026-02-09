import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export const useNextButtonAnimation = (
  buttonRef: RefObject<HTMLButtonElement | null>,
  isDisabled: boolean,
  onLevelComplete: () => void,
  playClickSound: () => void 
) => {
  useGSAP(
    () => {
      const btn = buttonRef.current;
      if (!btn) return;

      const handleMouseEnter = () => {
        if (isDisabled) return;

        gsap.to(btn, {
          scale: 1.02,
          boxShadow: "0 4px 12px rgba(36, 139, 191, 0.4)",
          duration: 0.3,
          ease: "power2.out",
        });
      };

      const handleMouseLeave = () => {
        gsap.to(btn, {
          scale: 1,
          boxShadow: "0 0 0 rgba(36, 139, 191, 0)",
          duration: 0.3,
          ease: "power2.out",
        });
      };

      const handleClick = () => {
        if (isDisabled) return;

        playClickSound();

        gsap.to(btn, {
          scale: 0.98,
          duration: 0.15,
          yoyo: true,
          repeat: 1,
          ease: "back.out(1.7)",
          onComplete: onLevelComplete,
        });
      };

      btn.addEventListener("mouseenter", handleMouseEnter);
      btn.addEventListener("mouseleave", handleMouseLeave);
      btn.addEventListener("click", handleClick);

      return () => {
        btn.removeEventListener("mouseenter", handleMouseEnter);
        btn.removeEventListener("mouseleave", handleMouseLeave);
        btn.removeEventListener("click", handleClick);
      };
    },
    { dependencies: [isDisabled, onLevelComplete] }
  );
};
