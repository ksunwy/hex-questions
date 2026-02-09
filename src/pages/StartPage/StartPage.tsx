import { useRef } from "react";

import { hexImages } from "../../lib/hexImages";

import { useHexGridAnimation } from "./animations/useHexGridAnimation";
import { useTitleAnimation } from "./animations/useTitleAnimation";
import { useSelectionAnimation } from "./animations/useSelectionAnimation";
import { usePlayButtonAnimation } from "./animations/usePlayButtonAnimation";
import { useClickSound } from "../../hooks/useClickSound";


const StartPage: React.FC<StartPageProps> = ({
    unlockedHexKeys,
    completedHexKeys,
    selectedHexKey,
    onSelectHex,
    onStartGame,
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const playButtonRef = useRef<HTMLButtonElement>(null);

    const isPlayDisabled = !selectedHexKey;
    const selectedHex = selectedHexKey
        ? hexImages.find((h) => h.key === selectedHexKey)
        : null;

    const { clickSoundRef: playClickSoundRef, playClickSound: playPlayClickSound } = useClickSound();

    useHexGridAnimation(containerRef);
    useTitleAnimation();
    useSelectionAnimation(selectedHexKey);
    usePlayButtonAnimation(playButtonRef, isPlayDisabled, onStartGame, playPlayClickSound);


    return (
        <>
            <div className="absolute top-0 left-0 w-full h-full bg-[rgba(0,0,0,0.25)] blur-[27px] rounded-[40px] z-1" />
            <section className="flex flex-col gap-8.25 md:gap-14 items-center justify-center z-10">
                <div className="relative">
                    <div className="absolute w-70.75 h-14.5 top-0 left-[calc(50%-283px/2-5px)] bg-[rgba(0,0,0,0.2)] blur-[27px] rounded-[40px] z-2" />
                    <h1 className="text-2xl md:text-3xl leading-[100%] text-center z-10 title">
                        Тыкни по гексу, <br /> чтобы выбрать уровень
                    </h1>
                </div>
                <div ref={containerRef} className="relative flex w-[359.26px] h-103.5 md:scale-110">
                    {hexImages.map(hex => {
                        const isUnlocked = unlockedHexKeys.includes(hex.key);
                        const isCompleted = completedHexKeys.includes(hex.key);
                        const isSelected = selectedHexKey === hex.key;

                        let highlightClass = "";
                        if (isSelected) {
                            highlightClass = "";
                        } else if (isCompleted) {
                            highlightClass = "opacity-60 brightness-75";
                        } else {
                            highlightClass = "cursor-not-allowed";
                        }

                        const containerClasses = ` absolute ${hex.className} w-[${hex.width}] h-[${hex.height}] transition-all duration-300 hex-button ${isUnlocked && !isSelected ? "cursor-pointer hover:brightness-110" : "cursor-default"} ${highlightClass}`;

                        return (
                            <button key={hex.key} type="button" className={containerClasses} onClick={() => { if (isUnlocked && !isCompleted) { onSelectHex(hex.key); } }} disabled={!isUnlocked || isCompleted}>
                                <img src={hex.src} alt={hex.alt} width={hex.width} height={hex.height} className="block pointer-events-none select-none" />
                            </button>
                        );
                    })}
                    {selectedHex && (
                        <>
                            <img src="src/assets/selection.png" alt="selection frame" width={115} height={110} fetchPriority="high" className={`absolute pointer-events-none z-30 transition-all duration-300 selection ${selectedHex.className} min-w-28.75 min-h-27.5 -translate-x-3.25`} />
                            <img src="src/assets/horse.png" alt="horse character" width={73} height={74} className={` absolute pointer-events-none z-40 transition-all duration-300 horse-character ${selectedHex.className} w-[73.09px] h-[73.57px] -translate-y-7 translate-x-2 `} />
                        </>
                    )}
                </div>

                <button ref={playButtonRef} disabled={isPlayDisabled} className={`mt-4 text-2xl md:text-3xl leading-[100%] bg-[#1E802A] border-4 border-[#FFFFFF] w-57.25 h-14 flex items-center justify-center rounded-2xl play-btn ${isPlayDisabled ? "opacity-50 cursor-not-allowed" : "hover:bg-[#2e9c38] cursor-pointer"} `} >
                    Играть
                </button>
                <audio ref={playClickSoundRef} src="/audio/next-click.mp3" />
            </section>
        </>
    );
};

export default StartPage;

type StartPageProps = {
    unlockedHexKeys: string[];
    completedHexKeys: string[];
    selectedHexKey: string | null;
    onSelectHex: (hexKey: string) => void;
    onStartGame: () => void;
};