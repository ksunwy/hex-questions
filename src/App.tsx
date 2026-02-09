import { useAudio } from "./hooks/useAudio";
import { useGameLogic } from "./hooks/useGameLogic";

import StartPage from "./pages/StartPage/StartPage";
import QuestionPage from "./pages/QuestionPage/QuestionPage";


export default function App() {
  const {
    gameState,
    currentQuestion,
    selectedHexKey,
    unlockedHexKeys,
    completedHexKeys,
    startGame,
    completeQuestion,
    goToStartPage,
    selectHex,
  } = useGameLogic();
 const { audioRef } = useAudio("/audio/forest.mp3", gameState === "start");

  return (
    <main className="w-screen h-screen relative overflow-hidden">
      <audio ref={audioRef} src="/audio/forest.mp3" loop />
      <div className={`${gameState === "start" ? "opacity-100 pointer-events-auto flex mx-auto" : "opacity-0 pointer-events-none hidden"}`}>
        <StartPage unlockedHexKeys={unlockedHexKeys} completedHexKeys={completedHexKeys} selectedHexKey={selectedHexKey} onSelectHex={selectHex} onStartGame={startGame} />
      </div>

      <div className={`${gameState === "question" && currentQuestion ? "opacity-100 pointer-events-auto flex mx-auto" : "opacity-0 pointer-events-none hidden"}`}>
        {currentQuestion && (
          <QuestionPage question={currentQuestion} onLevelComplete={completeQuestion} goToStartPage={goToStartPage} />
        )}
      </div>
    </main>
  );
}