import React, { useState } from 'react';
import { GameState, Category, GameStats } from './types';
import MainMenu from './components/MainMenu';
import GameCanvas from './components/GameCanvas';
import GameOver from './components/GameOver';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [selectedCategory, setSelectedCategory] = useState<Category>(Category.ACAK);
  const [finalStats, setFinalStats] = useState<GameStats>({ score: 0, wordsLearned: [] });

  const handleStartGame = (category: Category) => {
    setSelectedCategory(category);
    setGameState(GameState.PLAYING);
  };

  const handleGameOver = (stats: GameStats) => {
    setFinalStats(stats);
    setGameState(GameState.GAME_OVER);
  };

  const handleGoHome = () => {
    setGameState(GameState.MENU);
  };

  const handleRestart = () => {
    setGameState(GameState.PLAYING);
  };

  return (
    <div className="w-full h-screen overflow-hidden select-none font-sans">
      {gameState === GameState.MENU && (
        <MainMenu onStart={handleStartGame} />
      )}
      
      {gameState === GameState.PLAYING && (
        <GameCanvas 
          category={selectedCategory} 
          onGameOver={handleGameOver} 
        />
      )}

      {gameState === GameState.GAME_OVER && (
        <GameOver 
          stats={finalStats} 
          onRestart={handleRestart} 
          onHome={handleGoHome} 
        />
      )}
    </div>
  );
};

export default App;