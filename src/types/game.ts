// Core game interfaces for the Bug Matching Game

export interface Card {
  id: number;
  imageUrl: string;
  imageName: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface GameState {
  cards: Card[];
  flippedCards: number[];
  matchedPairs: Set<string>;
  mistakes: number;
  gameStatus: "playing" | "won" | "lost";
}

// Component prop interfaces
export interface CardProps {
  card: Card;
  onClick: (cardId: number) => void;
  disabled: boolean;
}

export interface GameStatusProps {
  mistakes: number;
  maxMistakes: number;
  gameStatus: GameState["gameStatus"];
}

export interface BugMatchProps {
  // Props for the main BugMatch component (currently none, but defined for future extensibility)
}
