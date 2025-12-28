import React from 'react';
import { GameStats } from '../types';
import { ASSETS } from '../constants';

interface GameOverProps {
  stats: GameStats;
  onRestart: () => void;
  onHome: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ stats, onRestart, onHome }) => {
  // Get unique words for the summary list
  const uniqueWords = Array.from(new Set(stats.wordsLearned.map(w => w.id)))
    .map(id => stats.wordsLearned.find(w => w.id === id)!);

  const playSound = (file: string) => {
    new Audio(file).play().catch(e => console.error(e));
  };

  return (
    <div className="relative h-full w-full overflow-hidden font-fredoka select-none flex flex-col items-center justify-center p-4">
      {/* 1. BACKGROUND LAYER (Same as Menu) */}
      <img 
        src={ASSETS.MENU_BACKGROUND} 
        alt="Menu Background" 
        className="absolute inset-0 w-full h-full object-cover z-0"
        onError={(e) => {
            e.currentTarget.style.display = 'none'; 
        }}
      />
      
      {/* Fallback CSS Background */}
      <div className="absolute inset-0 z-[-1] bg-gradient-to-b from-sky-400 to-sky-200">
         <div className="absolute bottom-0 w-full h-1/3 bg-green-500 rounded-t-[50%]" />
         <div className="absolute bottom-0 w-full h-1/5 bg-green-600 rounded-t-[30%] translate-y-4" />
         <div className="absolute top-10 left-10 w-32 h-16 bg-white/80 rounded-full blur-md"></div>
         <div className="absolute top-24 right-20 w-40 h-20 bg-white/60 rounded-full blur-md"></div>
      </div>

      {/* 2. MAIN CONTENT CARD */}
      <div className="relative z-10 w-full max-w-md animate-bounce-in">
        
        {/* RIBBON HEADER */}
        <div className="relative z-20 mb-[-24px] mx-auto w-4/5">
             {/* Ribbon Back Folds (Triangle shapes) */}
             <div className="absolute top-4 -left-3 w-6 h-10 bg-orange-700 rounded-l-md transform skew-y-12 shadow-md"></div>
             <div className="absolute top-4 -right-3 w-6 h-10 bg-orange-700 rounded-r-md transform -skew-y-12 shadow-md"></div>

             {/* Ribbon Front */}
             <div className="relative bg-gradient-to-b from-orange-400 to-orange-600 text-white text-center py-4 px-2 rounded-lg border-b-4 border-orange-800 shadow-xl">
                <h2 className="text-3xl md:text-4xl font-['Titan_One'] drop-shadow-[0_2px_0_rgba(0,0,0,0.5)] tracking-wide leading-none mb-1">
                    HEBAT!
                </h2>
                <h3 className="text-sm md:text-lg font-['Titan_One'] text-yellow-100 mt-0 drop-shadow-sm uppercase tracking-wider">
                    BELAJAR SELESAI
                </h3>
                
                {/* Decorative Stars on Ribbon */}
                <div className="absolute -left-2 -top-2 text-yellow-300 text-2xl animate-pulse">✨</div>
                <div className="absolute -right-2 -bottom-2 text-yellow-300 text-2xl animate-pulse delay-100">✨</div>
             </div>
        </div>

        {/* SCORE DISPLAY */}
        <div className="text-center mb-5 mt-10">
            <h3 className="text-white font-['Titan_One'] text-lg md:text-xl drop-shadow-[0_2px_0_rgba(0,0,0,0.3)] flex items-center justify-center gap-2">
                Skor Akhir: 
            </h3>
            <div className="flex items-center justify-center gap-2 mt-[-5px]">
                <span className="text-yellow-400 text-5xl font-['Titan_One'] drop-shadow-[0_4px_0_rgba(0,0,0,0.2)]" style={{ WebkitTextStroke: '2px #ca8a04' }}>
                    {stats.score}
                </span> 
                <img src={ASSETS.UI_STAR} className="w-10 h-10 drop-shadow-md animate-pulse" alt="⭐" />
            </div>
        </div>

        {/* RESULTS CARD */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-2 pb-4 shadow-2xl border-4 border-sky-300 overflow-hidden">
            <div className="bg-sky-50 rounded-2xl p-4 h-64 md:h-72 flex flex-col border border-sky-100">
                <h4 className="text-center font-['Titan_One'] text-slate-500 mb-3 text-sm tracking-wider uppercase">
                    KATA YANG KAMU DAPAT:
                </h4>

                {/* LIST OF WORDS */}
                <div className="flex-1 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
                     {uniqueWords.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-gray-400 font-bold opacity-70">
                            <span className="text-4xl mb-2">🤔</span>
                            <span className="italic font-fredoka">Belum ada kata yang didapat!</span>
                        </div>
                     ) : (
                        uniqueWords.map((word, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-3 flex items-center justify-between shadow-[0_2px_0_rgba(0,0,0,0.05)] border border-gray-100">
                                <div className="text-gray-700 font-bold text-sm md:text-base truncate mr-2 flex-1 font-fredoka">
                                    <span className="mr-2 text-gray-400 font-['Titan_One']">{idx + 1}.</span>
                                    <span className="uppercase text-slate-800">{word.indonesian}</span>
                                    <span className="mx-1 text-gray-300">=</span>
                                    <span className="uppercase text-sky-600">{word.malay}</span>
                                </div>
                                <button
                                    onClick={() => playSound(word.audioFile)}
                                    className="bg-sky-400 hover:bg-sky-500 text-white rounded-lg p-2 min-w-[36px] h-9 flex items-center justify-center shadow-[0_3px_0_rgba(0,0,0,0.1)] active:shadow-none active:translate-y-1 transition-all"
                                >
                                    🔊
                                </button>
                            </div>
                        ))
                     )}
                </div>

                {/* SCROLL HINT */}
                <div className="mt-3 text-center text-[10px] text-gray-400 font-bold uppercase tracking-widest opacity-60 font-fredoka">
                    (Bisa di-scroll ke bawah)
                </div>
            </div>
        </div>

        {/* BUTTON ACTIONS */}
        <div className="flex gap-3 md:gap-4 justify-center mt-6 px-2">
             {/* BUTTON: MAIN LAGI (Yellow) */}
             <button
                onClick={onRestart}
                className="flex-1 bg-gradient-to-b from-yellow-400 to-amber-500 border-b-[6px] border-amber-600 rounded-2xl py-3 text-white font-['Titan_One'] tracking-wide text-lg md:text-xl shadow-lg active:border-b-0 active:translate-y-1.5 transition-all flex items-center justify-center hover:brightness-110"
             >
                MAIN LAGI
             </button>

             {/* BUTTON: KEMBALI (Blue) */}
             <button
                onClick={onHome}
                className="flex-1 bg-gradient-to-b from-blue-400 to-blue-600 border-b-[6px] border-blue-700 rounded-2xl py-3 text-white font-['Titan_One'] tracking-wide text-lg md:text-xl shadow-lg active:border-b-0 active:translate-y-1.5 transition-all flex items-center justify-center hover:brightness-110"
             >
                KEMBALI
             </button>
        </div>

      </div>
    </div>
  );
};

export default GameOver;