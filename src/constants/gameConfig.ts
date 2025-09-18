// Game configuration constants for the Bug Matching Game

// Game rules
export const MAX_MISTAKES = 10;
export const MAX_FLIPPED_CARDS = 2;

// Animation timings (in milliseconds)
export const CARD_FLIP_DURATION = 300;
export const MATCH_EVALUATION_DELAY = 1000;
export const CARD_FLIP_BACK_DELAY = 1500;

// Grid layout
export const MIN_GRID_COLUMNS = 2;
export const MAX_GRID_COLUMNS = 6;

// Game states
export const GAME_STATUS = {
  PLAYING: "playing" as const,
  WON: "won" as const,
  LOST: "lost" as const,
} as const;
