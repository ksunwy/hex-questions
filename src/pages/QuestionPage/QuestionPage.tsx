import { useRef } from "react";

import { useQuestionTimerAndAnswer } from "../../hooks/useQuestion";

import TimeIcon from "../../assets/icons/TimeIcon";

import { useQuestionEnterAnimation } from "./animations/useQuestionEnterAnimation";
import { useNextButtonAnimation } from "./animations/useNextButtonAnimation";

import type { Question } from "../../types";
import { useWinSound } from "../../hooks/useWinSound";
import { useClickSound } from "../../hooks/useClickSound";


export default function QuestionPage({
    question,
    onLevelComplete,
    goToStartPage,
}: QuestionPageProps) {
    const {
        timeLeft,
        formattedTime,
        selectedAnswer,
        answerStatus,
        isNextDisabled,
        handleAnswer,
        resetAnswer,
    } = useQuestionTimerAndAnswer(question, goToStartPage);

    const cardRef = useRef<HTMLDivElement>(null);
    const imageRef = useRef<HTMLImageElement>(null);
    const questionTextRef = useRef<HTMLHeadingElement>(null);
    const optionRefs = useRef<(HTMLDivElement | null)[]>([]);
    const nextButtonRef = useRef<HTMLButtonElement>(null);

    const { winSoundRef } = useWinSound(answerStatus === "correct");

    const getOptionClass = (option: string) => {
        if (selectedAnswer === option) {
            return answerStatus === "correct" ? "bg-[#2FAD34]" : "bg-[#C03A3A]";
        }
        if (answerStatus === "incorrect" && option === question.correctAnswer) {
            return "bg-[#2FAD34]";
        }
        return "bg-[#FFFFFF33] hover:bg-[#FFFFFF59]";
    };

    const { clickSoundRef: nextClickSoundRef, playClickSound: playNextClickSound } = useClickSound();

    useQuestionEnterAnimation({
        cardRef,
        imageRef,
        questionTextRef,
        optionRefs,
        nextButtonRef,
        questionId: question.id,
    });

    useNextButtonAnimation(
        nextButtonRef,
        isNextDisabled,
        onLevelComplete,
        playNextClickSound
    );

    return (
        <section className="w-full h-full flex items-center justify-center relative">
            <div ref={cardRef} className="w-90 h-128.5 md:h-140 bg-[#00000099] flex flex-col gap-2 md:gap-3.5 rounded-[36px] backdrop-blur-[5px] shadow-[4px_4px_9px_rgba(0,0,0,0.45)] paddings">
                <img
                    ref={imageRef}
                    src={question.image}
                    alt="question"
                    className="w-82 h-39.25 rounded-[20.5px]"
                />
                <h2 className="font-extended text-[13px] md:text-base">Вопрос {question.id} из 3</h2>
                <div className="relative flex rounded-[100px] h-5 md:h-10 w-full bg-white overflow-hidden">
                    <div
                        className="absolute inset-y-0 left-0 h-full bg-linear-to-r from-[#7BBD00] to-[#E0F000] transition-all duration-1000 ease-linear"
                        style={{
                            width: `${(timeLeft / 30) * 100}%`,
                        }}
                    />
                    <div className="relative z-10 flex items-center justify-between w-full h-full timer-padding">
                        <span className={`font-semibold text-[11px] md:text-xs ${timeLeft <= 3 ? "text-[#FA6001]" : ""}`}>
                            {formattedTime}
                        </span>
                        <TimeIcon className="absolute top-1/2 -translate-y-1/2 right-1.25" />
                    </div>
                </div>
                <h3 ref={questionTextRef} className="max-w-57.5 md:max-w-70 text-base md:text-lg">{question.question}</h3>
                {question.options.map((option, index) => (
                    <div
                        ref={(el) => {
                            optionRefs.current[index] = el;
                        }}
                        key={index}
                        className={`flex items-center justify-center text-base md:text-lg w-full h-12.25 md:h-15 rounded-2xl cursor-pointer transition-all duration-200 ${getOptionClass(option)} hover:scale-105`}
                        onClick={() => handleAnswer(option)}
                    >
                        {option}
                    </div>
                ))}
                {answerStatus === "incorrect" && (
                    <button
                        onClick={resetAnswer}
                        className="bg-[#248BBF] text-base md:text-lg w-full border-2 border-white h-12.25 rounded-2xl hover:scale-105 transition-transform"
                    >
                        Попробовать снова
                    </button>
                )}
                <button
                    ref={nextButtonRef}
                    onClick={() => { }}
                    disabled={isNextDisabled}
                    className={`bg-[#248BBF] text-base md:text-lg w-full border-2 border-white h-12.25 md:h-15 rounded-2xl ${isNextDisabled ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                    Далее
                </button>
                <audio ref={nextClickSoundRef} src="/audio/next-click.mp3" />
            </div>
            <audio ref={winSoundRef} src="/audio/win.mp3" />
        </section>
    );
};

type QuestionPageProps = {
    question: Question;
    onLevelComplete: () => void;
    goToStartPage: () => void;
};