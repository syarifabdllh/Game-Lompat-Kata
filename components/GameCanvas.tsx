import React, { useEffect, useRef, useState } from 'react';
import { Category, GameStats, WordItem } from '../types';
import { ASSETS, WORD_DATABASE, GAME_SPEED_START, GRAVITY, JUMP_FORCE, MAX_WORDS_PER_GAME } from '../constants';

interface GameCanvasProps {
  category: Category;
  onGameOver: (stats: GameStats) => void;
}

const GameCanvas: React.FC<GameCanvasProps> = ({ category, onGameOver }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const requestRef = useRef<number>(0);
  
  // Game Logic State
  const [isPaused, setIsPaused] = useState(false);
  const [scoreDisplay, setScoreDisplay] = useState(0);
  const [currentWordState, setCurrentWordState] = useState<WordItem | null>(null);

  // Assets Refs
  const playerRun1Img = useRef<HTMLImageElement>(new Image());
  const playerRun2Img = useRef<HTMLImageElement>(new Image());
  const playerJumpImg = useRef<HTMLImageElement>(new Image());
  const obstacleImg = useRef<HTMLImageElement>(new Image());
  const bgImg = useRef<HTMLImageElement>(new Image());

  // Audio Refs
  const currentAudioRef = useRef<HTMLAudioElement | null>(null);
  const bgmRef = useRef<HTMLAudioElement | null>(null);

  // Mutable Game State (for loop performance)
  const score = useRef(0);
  const gameSpeed = useRef(GAME_SPEED_START);
  const frameCount = useRef(0);
  
  // Physics State
  const player = useRef({
    x: 50,
    y: 0, 
    width: 50, 
    height: 80,
    dy: 0,
    grounded: true,
    isJumping: false
  });

  const obstacles = useRef<Array<{x: number, y: number, width: number, height: number, passed: boolean}>>([]);
  
  // Learning Logic
  const currentWord = useRef<WordItem | null>(null);
  const learnedWords = useRef<WordItem[]>([]);
  const availableWords = useRef<WordItem[]>([]);

  // --- BGM Initialization Effect ---
  useEffect(() => {
    if (ASSETS.BGM) {
      bgmRef.current = new Audio(ASSETS.BGM);
      bgmRef.current.loop = true;
      bgmRef.current.volume = 0.3; // Lower volume for background music

      const playPromise = bgmRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          console.log("BGM autoplay blocked. Waiting for user interaction.");
          // Fallback: Start BGM on first interaction
          const startBgm = () => {
            bgmRef.current?.play().catch(e => console.warn("BGM play failed:", e));
            window.removeEventListener('keydown', startBgm);
            window.removeEventListener('touchstart', startBgm);
            window.removeEventListener('mousedown', startBgm);
          };
          window.addEventListener('keydown', startBgm);
          window.addEventListener('touchstart', startBgm);
          window.addEventListener('mousedown', startBgm);
        });
      }
    }

    return () => {
      // Cleanup BGM on unmount
      if (bgmRef.current) {
        bgmRef.current.pause();
        bgmRef.current.currentTime = 0;
      }
    };
  }, []);

  // --- BGM Pause/Resume Effect ---
  useEffect(() => {
    if (!bgmRef.current) return;

    if (isPaused) {
      bgmRef.current.pause();
    } else {
      // Only resume if it exists and we have source (readyState check or catch error)
      bgmRef.current.play().catch(e => console.log("BGM resume blocked or empty source:", e));
    }
  }, [isPaused]);

  // --- Main Game Logic Effect ---
  useEffect(() => {
    // 1. Load Assets
    playerRun1Img.current.src = ASSETS.PLAYER_RUN_1;
    playerRun2Img.current.src = ASSETS.PLAYER_RUN_2;
    playerJumpImg.current.src = ASSETS.PLAYER_JUMP;
    obstacleImg.current.src = ASSETS.OBSTACLE;
    bgImg.current.src = ASSETS.BACKGROUND;

    // 2. Prepare Words
    if (category === Category.ACAK) {
      availableWords.current = [...WORD_DATABASE];
    } else {
      availableWords.current = WORD_DATABASE.filter(w => w.category === category);
    }
    if (availableWords.current.length === 0) availableWords.current = [...WORD_DATABASE];

    pickNewWord();

    // 3. Setup Input Listeners
    const handleInput = (e?: Event) => {
      if (isPaused) return; // Ignore input when paused

      if (e && e.type === 'touchstart') {
          // e.preventDefault(); // allow default for button clicks UI
      }
      
      if (player.current.grounded) {
        player.current.dy = -JUMP_FORCE;
        player.current.grounded = false;
        player.current.isJumping = true;
        
        playWordAudio();
        playSfx(ASSETS.JUMP_SFX);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') handleInput();
      if (e.code === 'Escape') setIsPaused(prev => !prev);
    };
    const onTouchStart = (e: TouchEvent) => {
        // Only jump if not tapping UI elements (like pause)
        const target = e.target as HTMLElement;
        if (!target.closest('.no-jump-zone')) {
            handleInput(e);
        }
    };
    const onMouseDown = (e: MouseEvent) => {
        const target = e.target as HTMLElement;
        if (!target.closest('.no-jump-zone')) {
            handleInput();
        }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('touchstart', onTouchStart, { passive: false });
    window.addEventListener('mousedown', onMouseDown);

    // 4. Start Loop
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('mousedown', onMouseDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused]);

  const pickNewWord = () => {
    const randomIndex = Math.floor(Math.random() * availableWords.current.length);
    currentWord.current = availableWords.current[randomIndex];
    setCurrentWordState(currentWord.current); // Update React state for UI
  };

  const playSfx = (src: string) => {
    if (!src) return;
    const sfx = new Audio(src);
    sfx.volume = 0.6; 
    sfx.play().catch(e => console.warn("SFX play failed:", e));
  };

  const playWordAudio = () => {
    if (!currentWord.current) return;

    if (currentAudioRef.current) {
      currentAudioRef.current.pause();
      currentAudioRef.current.currentTime = 0;
    }

    const audio = new Audio(currentWord.current.audioFile);
    currentAudioRef.current = audio;
    audio.play().catch(e => console.log("Audio play failed:", e));

    if (!learnedWords.current.find(w => w.id === currentWord.current?.id)) {
      learnedWords.current.push(currentWord.current);
    }
  };

  const animate = () => {
    if (isPaused) return; // Stop animation loop if paused

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize
    if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    // --- ADJUSTED GROUND HEIGHT ---
    // The visual ground in the new asset 'bg_game.png' occupies roughly the bottom 25% of the image.
    // We adjust the physics ground to match this visual baseline.
    const groundHeight = canvas.height * 0.25; 
    const groundY = canvas.height - groundHeight;

    // --- LOGIC ---
    frameCount.current++;
    // Very slow acceleration for kids
    gameSpeed.current += 0.0001; 

    // Player Physics
    player.current.dy += GRAVITY;
    player.current.y += player.current.dy;

    // Ground Collision
    if (player.current.y + player.current.height > groundY) {
      player.current.y = groundY - player.current.height;
      player.current.dy = 0;
      player.current.grounded = true;
      player.current.isJumping = false;
    }

    // Spawn Obstacles
    // Increased interval to 250 (approx 4 seconds at start) so obstacles are spaced out generously
    if (frameCount.current % 250 === 0 && Math.random() > 0.1) { 
        obstacles.current.push({
            x: canvas.width,
            y: groundY - 60, // Place on top of ground
            width: 60,
            height: 60,
            passed: false
        });
    }

    // Move Obstacles
    for (let i = obstacles.current.length - 1; i >= 0; i--) {
        let obs = obstacles.current[i];
        obs.x -= gameSpeed.current;

        // Collision Detection
        // Increased margin to 20px (smaller hitbox = harder to hit obstacle = easier game)
        const hitMargin = 20; 
        if (
            player.current.x + hitMargin < obs.x + obs.width &&
            player.current.x + player.current.width - hitMargin > obs.x &&
            player.current.y + hitMargin < obs.y + obs.height &&
            player.current.y + player.current.height > obs.y
        ) {
            playSfx(ASSETS.GAME_OVER_SFX);
            onGameOver({
                score: score.current,
                wordsLearned: learnedWords.current
            });
            return; 
        }

        if (obs.x + obs.width < player.current.x && !obs.passed) {
            obs.passed = true;
            score.current++;
            setScoreDisplay(score.current); // Sync React state

            // Check Win Condition (Max Words)
            if (score.current >= MAX_WORDS_PER_GAME) {
                // Play finish sound if available, otherwise just end
                onGameOver({
                    score: score.current,
                    wordsLearned: learnedWords.current
                });
                return; // Exit loop
            }

            pickNewWord(); 
        }

        if (obs.x + obs.width < 0) {
            obstacles.current.splice(i, 1);
        }
    }

    // --- DRAWING ---
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 1. Background
    if (bgImg.current.complete && bgImg.current.naturalWidth !== 0) {
      ctx.drawImage(bgImg.current, 0, 0, canvas.width, canvas.height);
    } else {
      // Fallback if image not loaded yet
      ctx.fillStyle = '#87CEEB'; 
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#4ADE80';
      ctx.fillRect(0, groundY, canvas.width, groundHeight);
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(0, groundY + 20, canvas.width, groundHeight - 20);
    }

    // 2. Obstacles
    obstacles.current.forEach(obs => {
        if (obstacleImg.current.complete && obstacleImg.current.naturalWidth !== 0) {
             ctx.drawImage(obstacleImg.current, obs.x, obs.y, obs.width, obs.height);
        } else {
             ctx.fillStyle = '#57534E';
             ctx.beginPath();
             ctx.arc(obs.x + obs.width/2, obs.y + obs.height/2, obs.width/2, 0, Math.PI * 2);
             ctx.fill();
        }
    });

    // 3. Player
    const p = player.current;
    let currentImg = playerRun1Img.current; 
    
    if (p.isJumping) {
      currentImg = playerJumpImg.current;
    } else {
      const animationSpeed = 10;
      const frameIndex = Math.floor(frameCount.current / animationSpeed) % 2;
      currentImg = frameIndex === 0 ? playerRun1Img.current : playerRun2Img.current;
    }

    if (currentImg.complete && currentImg.naturalWidth !== 0) {
       ctx.drawImage(currentImg, p.x, p.y, p.width, p.height);
    } else {
       ctx.fillStyle = 'blue';
       ctx.fillRect(p.x, p.y, p.width, p.height);
    }

    // --- LOOP ---
    requestRef.current = requestAnimationFrame(animate);
  };

  // Restart loop when unpaused
  useEffect(() => {
    if (!isPaused) {
        requestRef.current = requestAnimationFrame(animate);
    } else if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
    }
  }, [isPaused]);

  return (
    <div className="relative w-full h-full bg-black select-none overflow-hidden font-fredoka">
      <canvas 
        ref={canvasRef} 
        className="game-canvas block w-full h-full cursor-pointer"
      />
      
      {/* ================= HUD UI ================= */}
      
      {/* 1. Header Bar */}
      <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-start z-10 no-jump-zone pointer-events-none">
        {/* Pause Button */}
        <button 
          onClick={() => setIsPaused(!isPaused)}
          className="pointer-events-auto bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl px-4 py-2 border-b-4 border-red-700 active:border-b-0 active:translate-y-1 shadow-lg flex items-center gap-2"
        >
            {isPaused ? '▶ LANJUT' : 'II PAUSE'}
        </button>

        {/* Score Board */}
        <div className="bg-blue-500 text-white font-bold rounded-xl px-4 py-2 border-b-4 border-blue-700 shadow-lg flex items-center gap-2">
            <span>Skor: {scoreDisplay}/{MAX_WORDS_PER_GAME}</span>
            <img src={ASSETS.UI_STAR} className="w-6 h-6" alt="⭐" />
        </div>
      </div>

      {/* 2. Target Word Display (Center Top - Compact Pill) */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 z-0 pointer-events-none w-full flex justify-center px-4">
        {currentWordState && (
            <div className="animate-fade-in-down bg-white/95 backdrop-blur-sm pl-2 pr-6 py-2 rounded-full shadow-xl border-b-4 border-gray-200 flex items-center gap-3">
                {/* Image Circle */}
                {currentWordState.image && (
                    <div className="w-12 h-12 bg-sky-100 rounded-full flex items-center justify-center border-2 border-sky-200 overflow-hidden shrink-0">
                        <img 
                            src={currentWordState.image} 
                            alt="Target" 
                            className="w-8 h-8 object-contain drop-shadow-sm"
                        />
                    </div>
                )}
                
                {/* Text Content */}
                <div className="flex flex-col items-start justify-center">
                    <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest leading-none mb-0.5">Bahasa Indonesia</p>
                    <h2 className="text-xl font-black text-gray-800 leading-none uppercase">{currentWordState.indonesian}</h2>
                </div>
            </div>
        )}
      </div>

      {/* 3. Pause Menu Overlay */}
      {isPaused && (
        <div className="absolute inset-0 bg-black/60 z-50 flex items-center justify-center backdrop-blur-sm no-jump-zone">
            <div className="bg-white p-8 rounded-3xl shadow-2xl text-center animate-bounce-in border-4 border-yellow-400">
                <h2 className="text-3xl font-black text-blue-600 mb-6">PERMAINAN DIHENTIKAN</h2>
                <button 
                    onClick={() => setIsPaused(false)}
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-xl border-b-4 border-green-700 active:border-b-0 active:translate-y-1 mb-4 text-xl"
                >
                    LANJUTKAN
                </button>
                <button 
                     onClick={() => onGameOver({ score: score.current, wordsLearned: learnedWords.current })}
                     className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded-xl border-b-4 border-red-700 active:border-b-0 active:translate-y-1 text-xl"
                >
                    KELUAR
                </button>
            </div>
        </div>
      )}

    </div>
  );
};

export default GameCanvas;