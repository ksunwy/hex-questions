import { useMemo, useState, useEffect, useCallback } from "react";
import { questions } from "../lib/questions";
import type { Question } from "../types";

type GameState = "start" | "question";

export function useGameLogic() {
  const [gameState, setGameState] = useState<GameState>("start");
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [completedQuestionIds, setCompletedQuestionIds] = useState<number[]>([]);
  const [selectedHexKey, setSelectedHexKey] = useState<string | null>(null);

  const firstQuestion = questions[0]!;
  const firstHexKey = firstQuestion.hexKey;

  const isFirstQuestionCompleted = completedQuestionIds.includes(firstQuestion.id);

  useEffect(() => {
    if (gameState !== "start" || selectedHexKey !== null) return;

    if (!isFirstQuestionCompleted) {
      setSelectedHexKey(firstHexKey);
      return;
    }

    const nextQuestion = questions.find((q) => !completedQuestionIds.includes(q.id));
    if (nextQuestion) {
      setSelectedHexKey(nextQuestion.hexKey);
    }
  }, [gameState, selectedHexKey, isFirstQuestionCompleted, completedQuestionIds, firstHexKey]);

  const unlockedHexKeys = useMemo<string[]>(() => {
    if (!isFirstQuestionCompleted) {
      return [firstHexKey];
    }
    return questions
      .filter((q) => !completedQuestionIds.includes(q.id))
      .map((q) => q.hexKey);
  }, [isFirstQuestionCompleted, completedQuestionIds, firstHexKey]);

  const completedHexKeys = useMemo<string[]>(() => {
    return questions
      .filter((q) => completedQuestionIds.includes(q.id))
      .map((q) => q.hexKey);
  }, [completedQuestionIds]);

  const startGame = useCallback(() => {
    if (!selectedHexKey) return;

    const question = questions.find((q) => q.hexKey === selectedHexKey);
    if (!question || completedQuestionIds.includes(question.id)) return;

    setCurrentQuestion(question);
    setGameState("question");
  }, [selectedHexKey, completedQuestionIds]);

  const completeQuestion = useCallback(() => {
    if (!currentQuestion) return;

    setCompletedQuestionIds((prev) =>
      prev.includes(currentQuestion.id) ? prev : [...prev, currentQuestion.id],
    );

    setCurrentQuestion(null);
    setGameState("start");
  }, [currentQuestion]);

  const goToStartPage = useCallback(() => {
    setGameState("start");
    setCurrentQuestion(null);
  }, []);

  const selectHex = useCallback((hexKey: string) => {
    setSelectedHexKey(hexKey);
  }, []);

  return {
    gameState,
    currentQuestion,
    selectedHexKey,
    unlockedHexKeys,
    completedHexKeys,
    startGame,
    completeQuestion,
    goToStartPage,
    selectHex,
  };
}