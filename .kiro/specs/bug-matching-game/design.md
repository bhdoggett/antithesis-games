# Bug Matching Game Design Document

## Overview

The Bug Matching Game is a React-based memory game component that uses Antithesis bug SVG assets. Players flip cards to find matching pairs of bug images within a 10-mistake limit. The game features a responsive grid layout, smooth animations, and clear visual feedback for game state changes.

## Architecture

The game follows a component-based React architecture with centralized state management using React hooks. The design emphasizes immutable state updates and clear separation of concerns between game logic, UI rendering, and asset management.

### Core Components

- **BugMatch**: Main game component managing all game state and logic
- **Card**: Individual card component handling click events and visual states
- **GameStatus**: Component displaying current mistakes and game outcome

## Components and Interfaces

### BugMatch Component

```typescript
interface GameState {
  cards: Card[];
  flippedCards: number[];
  matchedPairs: Set<string>;
  mistakes: number;
  gameStatus: "playing" | "won" | "lost";
}

interface Card {
  id: number;
  imageUrl: string;
  imageName: string;
  isFlipped: boolean;
  isMatched: boolean;
}
```

### Card Component

```typescript
interface CardProps {
  card: Card;
  onClick: (cardId: number) => void;
  disabled: boolean;
}
```

### Game Logic Functions

- `initializeGame()`: Creates shuffled card deck with pairs
- `handleCardClick(cardId)`: Manages card flipping logic
- `checkForMatch()`: Evaluates if two flipped cards match
- `resetFlippedCards()`: Flips non-matched cards back after delay
- `checkWinCondition()`: Determines if all pairs are found
- `restartGame()`: Resets all game state

## Data Models

### Card State Management

Cards exist in four states:

1. **Face Down**: Default state showing card back
2. **Flipped**: Temporarily revealed showing bug image
3. **Matched**: Permanently revealed and disabled
4. **Disabled**: Temporarily unclickable during evaluation

### Game Flow State Machine

```mermaid
stateDiagram-v2
    [*] --> Playing
    Playing --> Evaluating : Two cards flipped
    Evaluating --> Playing : Cards don't match
    Evaluating --> Playing : Cards match (continue)
    Playing --> Won : All pairs matched
    Playing --> Lost : 10 mistakes reached
    Won --> Playing : Restart game
    Lost --> Playing : Restart game
```

### Asset Management

- Dynamic import of all SVG files from `src/assets/bugs/`
- Each bug image appears exactly twice in the game
- Images are loaded as ES6 modules for optimal bundling

## Error Handling

### Asset Loading

- Graceful fallback if bug images fail to load
- Error boundaries to prevent game crashes
- Console warnings for missing assets

### Game State Validation

- Prevent clicks on already matched cards
- Limit simultaneous flipped cards to maximum of 2
- Validate game state transitions before updates

### User Input Validation

- Debounce rapid clicking to prevent state corruption
- Ignore clicks during card flip animations
- Prevent interaction during game evaluation phase

## Testing Strategy

### Unit Tests

- Card component rendering and click handling
- Game logic functions (matching, win/loss conditions)
- State management and transitions
- Asset loading and error handling

### Integration Tests

- Complete game flow from start to finish
- Win condition scenarios (all pairs matched)
- Loss condition scenarios (10 mistakes reached)
- Restart functionality

### Visual Tests

- Card flip animations
- Responsive grid layout across screen sizes
- Accessibility compliance (keyboard navigation, screen readers)

### Performance Tests

- Memory usage with large number of cards
- Animation smoothness during rapid interactions
- Asset loading optimization

## Implementation Details

### Grid Layout

- CSS Grid for responsive card arrangement
- Dynamic grid sizing based on number of bug images
- Maintains aspect ratio across different screen sizes

### Animation System

- CSS transitions for card flip effects
- Staggered reveal animations for matched pairs
- Smooth state transitions with appropriate timing

### Accessibility Features

- ARIA labels for screen readers
- Keyboard navigation support
- High contrast mode compatibility
- Focus management for card interactions

### Performance Optimizations

- Memoized card components to prevent unnecessary re-renders
- Efficient state updates using functional setState patterns
- Lazy loading of game assets
- Debounced user interactions
