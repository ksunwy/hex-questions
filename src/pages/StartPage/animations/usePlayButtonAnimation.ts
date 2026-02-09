import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export const usePlayButtonAnimation = (
  buttonRef: RefObject<HTMLButtonElement | null>,
  isDisabled: boolean,
  onStartGame: () => void,
  playClickSound: () => void 
) => {
  useGSAP(
    () => {
      if (!buttonRef.current) return;

      const btn = buttonRef.current;

      const handleClick = () => {
        if (btn.disabled) return;

         playClickSound(); 

        const tl = gsap.timeline({
          defaults: { ease: "power2.out" },
          onComplete: onStartGame,
        });

        tl.to(btn, { scale: 0.9, duration: 0.08 })
          .to(btn, { scale: 1, duration: 0.4, ease: "back.out(3)" })
          .to(
            btn,
            { boxShadow: "0 0 30px 10px #2e9c3888", duration: 0.15 },
            0.08
          )
          .to(btn, { boxShadow: "0 0 0 0 #FFFFFF00", duration: 0.3 });
      };

      btn.addEventListener("click", handleClick);
      return () => btn.removeEventListener("click", handleClick);
    },
    { dependencies: [onStartGame, isDisabled] }
  );

  useGSAP(
    () => {
      if (isDisabled || !buttonRef.current) return;

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 3 });

      tl.to(buttonRef.current, { scale: 1.07, duration: 0.2 })
        .to(buttonRef.current, { scale: 1, duration: 0.2 })
        .to(buttonRef.current, { scale: 1.04, duration: 0.15 })
        .to(buttonRef.current, { scale: 1, duration: 0.3 });
    },
    { dependencies: [isDisabled], scope: buttonRef }
  );
};
