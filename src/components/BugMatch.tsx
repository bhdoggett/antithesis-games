import React, { useState, useEffect } from "react";
import { GameState, Card } from "../types/game";
import { GAME_STATUS, MAX_MISTAKES } from "../constants/gameConfig";
import { initializeGameCards } from "../utils/assetManager";

export const BugMatch: React.FC = () => {
  // Initial game state
  const [gameState, setGameState] = useState<GameState>({
    cards: [],
    flippedCards: [],
    matchedPairs: new Set<string>(),
    mistakes: 0,
    gameStatus: GAME_STATUS.PLAYING,
  });

  const [isLoading, setIsLoading] = useState(true);

  /**
   * Initializes the game by loading assets and creating shuffled card deck
   */
  const initializeGame = async (): Promise<void> => {
    try {
      setIsLoading(true);
      const cards = await initializeGameCards();

      setGameState({
        cards,
        flippedCards: [],
        matchedPairs: new Set<string>(),
        mistakes: 0,
        gameStatus: GAME_STATUS.PLAYING,
      });
    } catch (error) {
      console.error("Failed to initialize game:", error);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Restarts the game by reinitializing all game state
   */
  const restartGame = (): void => {
    initializeGame();
  };

  // Initialize game on component mount
  useEffect(() => {
    initializeGame();
  }, []);

  if (isLoading) {
    return <div>Loading game...</div>;
  }

  return (
    <div className="bug-match-game">
      <div className="game-header">
        <h1>Bug Matching Game</h1>
        <div className="game-stats">
          <span>
            Mistakes: {gameState.mistakes}/{MAX_MISTAKES}
          </span>
          <button onClick={restartGame}>Restart Game</button>
        </div>
      </div>

      <div className="game-status">
        {gameState.gameStatus === GAME_STATUS.WON && (
          <div className="victory-message">🎉 You Won! All pairs matched!</div>
        )}
        {gameState.gameStatus === GAME_STATUS.LOST && (
          <div className="defeat-message">💥 Game Over! Too many mistakes.</div>
        )}
      </div>

      <div className="cards-grid">
        {gameState.cards.map((card) => (
          <div key={card.id} className="card-placeholder">
            Card {card.id} - {card.imageName}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BugMatch;
