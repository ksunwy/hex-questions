import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export const useTitleAnimation = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".title",
      { opacity: 0 },
      {
        opacity: 1,
        delay: 1,
        duration: 0.7,
        ease: "power2.out",
      }
    );

    gsap.to(".title", {
      scale: 1.04,
      duration: 3.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  });
};
