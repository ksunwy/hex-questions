import { useState, useEffect, useCallback } from "react";
import type { Question } from "../types";

type AnswerStatus = "correct" | "incorrect" | null;

interface UseQuestionTimerAndAnswerReturn {
  timeLeft: number;
  formattedTime: string;
  isTimerRunning: boolean;
  selectedAnswer: string | null;
  answerStatus: AnswerStatus;
  isNextDisabled: boolean;
  handleAnswer: (option: string) => void;
  resetAnswer: () => void;
  stopTimer: () => void;
}

export function useQuestionTimerAndAnswer(
  question: Question,
  onTimeOut: () => void,
): UseQuestionTimerAndAnswerReturn {
  const [timeLeft, setTimeLeft] = useState(30);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answerStatus, setAnswerStatus] = useState<AnswerStatus>(null);

  useEffect(() => {
    if (!isTimerRunning) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isTimerRunning]);

  useEffect(() => {
    if (timeLeft === 0 && answerStatus !== "correct") {
      onTimeOut();
    }
  }, [timeLeft, answerStatus, onTimeOut]);

  const handleAnswer = useCallback(
    (option: string) => {
      if (selectedAnswer !== null) return;

      setSelectedAnswer(option);
      const isCorrect = option === question.correctAnswer;
      setAnswerStatus(isCorrect ? "correct" : "incorrect");
      setIsTimerRunning(false);
    },
    [selectedAnswer, question.correctAnswer],
  );

  const resetAnswer = useCallback(() => {
    setSelectedAnswer(null);
    setAnswerStatus(null);
    setIsTimerRunning(true);
    setTimeLeft(30); 
  }, []);

  const stopTimer = useCallback(() => {
    setIsTimerRunning(false);
  }, []);

  const formattedTime = `0:${timeLeft.toString().padStart(2, "0")}`;

  const isNextDisabled = answerStatus !== "correct";

  return {
    timeLeft,
    formattedTime,
    isTimerRunning,
    selectedAnswer,
    answerStatus,
    isNextDisabled,
    handleAnswer,
    resetAnswer,
    stopTimer,
  };
}