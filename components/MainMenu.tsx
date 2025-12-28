import React, { useState } from 'react';
import { Category } from '../types';
import { ASSETS } from '../constants';

interface MainMenuProps {
  onStart: (category: Category) => void;
}

const MainMenu: React.FC<MainMenuProps> = ({ onStart }) => {
  const [showCategories, setShowCategories] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden bg-sky-300 font-fredoka select-none">
      {/* 1. BACKGROUND LAYER */}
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

      {/* 2. MAIN CONTENT */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full w-full px-4 pb-12">
        
        {!showCategories ? (
          /* ================= START SCREEN ================= */
          <>
            {/* LOGO SECTION */}
            <div className="mb-8 md:mb-12 text-center animate-fade-in-down">
                <div className="relative inline-block">
                    {/* Styled Text with Titan One Font */}
                    <div className="relative flex flex-col items-center">
                        <h1 className="font-['Titan_One'] text-6xl md:text-8xl text-yellow-400 tracking-wide leading-none transform -rotate-2"
                            style={{ 
                                WebkitTextStroke: '3px #1e40af', // Blue-800
                                textShadow: '4px 4px 0px #1e40af' 
                            }}>
                        DUNIA
                        </h1>
                        <h1 className="font-['Titan_One'] text-6xl md:text-8xl text-yellow-400 tracking-wide leading-none transform rotate-2 -mt-2"
                            style={{ 
                                WebkitTextStroke: '3px #1e40af', 
                                textShadow: '4px 4px 0px #1e40af' 
                            }}>
                        BELAJAR
                        </h1>
                    </div>
                </div>
            </div>

            {/* START BUTTON */}
            <div className="w-full max-w-lg flex items-center justify-center">
                <button 
                    onClick={() => setShowCategories(true)}
                    className="group relative w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-to-b from-green-400 to-green-600 border-[8px] border-white shadow-[0_10px_20px_rgba(0,0,0,0.3)] flex items-center justify-center transform transition-all duration-300 hover:scale-110 active:scale-95 active:shadow-none"
                >
                    {/* Shine effect */}
                    <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-12 bg-white/30 rounded-full blur-[4px] pointer-events-none" />
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-16 h-8 bg-white/10 rounded-full blur-[8px] pointer-events-none" />
                    
                    <span className="text-4xl md:text-5xl font-['Titan_One'] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)] tracking-wider">MULAI</span>
                </button>
            </div>

            {/* FOOTER */}
            <div className="absolute bottom-4 text-white font-bold text-shadow-md text-sm md:text-base opacity-90 drop-shadow-md">
                v.1.0 - Skripsi [Nama Kamu]
            </div>

            {/* Sound Icon */}
            <div className="absolute top-4 left-4">
              <button className="bg-white/20 p-2 rounded-full backdrop-blur-sm hover:bg-white/40 transition">
                <span className="text-2xl">🔊</span>
              </button>
            </div>
          </>

        ) : (
          /* ================= CATEGORY SELECTION SCREEN ================= */
          <div className="w-full h-full flex flex-col items-center pt-2 md:pt-4 animate-fade-in-up">
            
            {/* BACK BUTTON (Top Left) */}
            <button 
                onClick={() => setShowCategories(false)}
                className="absolute top-4 left-4 z-20 bg-red-500 hover:bg-red-400 border-2 border-white rounded-xl px-4 py-2 flex items-center gap-2 shadow-[0_4px_0_#991b1b] active:translate-y-1 active:shadow-none transition-all"
            >
                <span className="text-yellow-300 font-['Titan_One'] text-xl mt-1">⬅</span>
                <span className="text-white font-['Titan_One'] tracking-wide">Kembali</span>
            </button>

            {/* TITLE: LOMPAT KATA (Colorful) */}
            <div className="mt-16 md:mt-12 mb-2 flex items-baseline justify-center gap-1 drop-shadow-md">
                 <Letter color="text-blue-500" stroke="#fff">L</Letter>
                 <Letter color="text-red-500" stroke="#fff">O</Letter>
                 <Letter color="text-yellow-400" stroke="#fff">M</Letter>
                 <Letter color="text-purple-500" stroke="#fff">P</Letter>
                 <Letter color="text-green-500" stroke="#fff">A</Letter>
                 <Letter color="text-blue-400" stroke="#fff">T</Letter>
                 <div className="w-4"></div>
                 <Letter color="text-orange-500" stroke="#fff">K</Letter>
                 <Letter color="text-indigo-500" stroke="#fff">A</Letter>
                 <Letter color="text-rose-500" stroke="#fff">T</Letter>
                 <Letter color="text-lime-500" stroke="#fff">A</Letter>
            </div>

            <p className="text-blue-800 font-['Titan_One'] text-lg mb-6 bg-white/70 px-6 py-2 rounded-full backdrop-blur-sm shadow-sm border-2 border-white/50">
                Pilih Kotak Belajarmu:
            </p>

            {/* BUTTON GRID */}
            <div className="grid grid-cols-2 gap-4 md:gap-6 w-full max-w-md px-6">
                 {/* BENDA: Orange/Yellow */}
                 <CategoryCard 
                    gradient="bg-gradient-to-b from-yellow-300 to-orange-500"
                    shadow="shadow-orange-700"
                    label="BENDA"
                    iconSrc={ASSETS.ICON_BENDA}
                    onClick={() => onStart(Category.BENDA)}
                 />

                 {/* KERJA: Blue/Cyan */}
                 <CategoryCard 
                    gradient="bg-gradient-to-b from-cyan-300 to-blue-500"
                    shadow="shadow-blue-700"
                    label="KERJA"
                    iconSrc={ASSETS.ICON_KERJA}
                    onClick={() => onStart(Category.KERJA)}
                 />

                 {/* SIFAT: Pink/Red */}
                 <CategoryCard 
                    gradient="bg-gradient-to-b from-pink-300 to-rose-500"
                    shadow="shadow-rose-700"
                    label="SIFAT"
                    iconSrc={ASSETS.ICON_SIFAT}
                    onClick={() => onStart(Category.SIFAT)}
                 />

                 {/* ACAK: Purple/Violet */}
                 <CategoryCard 
                    gradient="bg-gradient-to-b from-violet-300 to-purple-600"
                    shadow="shadow-purple-800"
                    label="ACAK"
                    iconSrc={ASSETS.ICON_ACAK}
                    onClick={() => onStart(Category.ACAK)}
                 />
            </div>

          </div>
        )}
      </div>
    </div>
  );
};

// --- HELPER COMPONENTS ---

const Letter: React.FC<{color: string, stroke: string, children: React.ReactNode}> = ({color, stroke, children}) => (
    <span className={`text-4xl md:text-5xl font-['Titan_One'] ${color} transform hover:scale-110 transition-transform cursor-default`} 
          style={{ WebkitTextStroke: `2px ${stroke}`, textShadow: '2px 2px 0px rgba(0,0,0,0.2)' }}>
        {children}
    </span>
);

const CategoryCard: React.FC<{
    gradient: string, 
    shadow: string, 
    label: string, 
    iconSrc: string, 
    onClick: () => void
}> = ({ gradient, shadow, label, iconSrc, onClick }) => (
    <button 
        onClick={onClick}
        className={`group relative w-full aspect-square rounded-3xl ${gradient} border-[4px] border-white/50 shadow-[0_8px_0_rgba(0,0,0,0.2)] ${shadow} flex flex-col items-center justify-center transition-all hover:brightness-110 active:scale-95 active:shadow-none active:translate-y-2`}
    >
        {/* Gloss Overlay */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/40 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-2 right-2 w-8 h-8 bg-white/30 rounded-full blur-sm pointer-events-none" />

        {/* Icon */}
        <div className="flex-1 flex items-center justify-center pt-2">
            <img src={iconSrc} alt={label} className="w-2/3 h-2/3 object-contain drop-shadow-md group-hover:scale-110 transition-transform duration-300" />
        </div>

        {/* Label */}
        <div className="mb-4">
             <span className="text-white font-['Titan_One'] text-xl md:text-2xl tracking-wider drop-shadow-[0_2px_0_rgba(0,0,0,0.3)] uppercase">
                {label}
             </span>
        </div>
    </button>
);

export default MainMenu;