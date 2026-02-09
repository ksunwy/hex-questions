import type { RefObject } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

type Params = {
  cardRef: RefObject<HTMLDivElement | null>;
  imageRef: RefObject<HTMLImageElement | null>;
  questionTextRef: RefObject<HTMLHeadingElement | null>;
  optionRefs: RefObject<(HTMLDivElement | null)[]>;
  nextButtonRef: RefObject<HTMLButtonElement | null>;
  questionId: number;
};

export const useQuestionEnterAnimation = ({
  cardRef,
  imageRef,
  questionTextRef,
  optionRefs,
  nextButtonRef,
  questionId,
}: Params) => {
  useGSAP(
    () => {
      if (!cardRef.current) return;

      gsap.fromTo(
        cardRef.current,
        { scale: 0.95, opacity: 0, y: 40 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "back.out(1.2)",
        }
      );

      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      tl.fromTo(
        imageRef.current,
        { scale: 1.1, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6 },
        0.2
      )
        .fromTo(
          questionTextRef.current,
          { y: 15, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5 },
          0.6
        )
        .fromTo(
          optionRefs.current,
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.1,
          },
          0.9
        )
        .fromTo(
          nextButtonRef.current,
          { scale: 0.8, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5 },
          1.2
        );
    },
    { dependencies: [questionId] }
  );
};
