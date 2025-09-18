// Asset management utilities for the Bug Matching Game

import { Card } from "../types/game";

// Interface for bug asset information
export interface BugAsset {
  name: string;
  url: string;
}

/**
 * Dynamically imports all bug SVG files from the assets/bugs folder
 * @returns Promise<BugAsset[]> Array of bug assets with name and URL
 */
export async function loadBugAssets(): Promise<BugAsset[]> {
  // Use Vite's glob import to dynamically load all SVG files from the bugs folder
  const bugModules = import.meta.glob("/src/assets/bugs/*.svg", {
    eager: true,
    query: "?url",
    import: "default",
  });

  const bugAssets: BugAsset[] = [];

  for (const [path, url] of Object.entries(bugModules)) {
    // Extract filename from path for the name
    const filename = path.split("/").pop() || "";
    const name = filename.replace(".svg", "");

    bugAssets.push({
      name,
      url: url as string,
    });
  }

  return bugAssets;
}

/**
 * Creates card pairs from available bug images
 * Each bug image appears exactly twice in the returned array
 * @param bugAssets Array of bug assets to create cards from
 * @returns Card[] Array of cards with each bug appearing twice, shuffled
 */
export function createCardPairs(bugAssets: BugAsset[]): Card[] {
  const cards: Card[] = [];
  let cardId = 0;

  // Create two cards for each bug asset (pairs)
  bugAssets.forEach((asset) => {
    // First card of the pair
    cards.push({
      id: cardId++,
      imageUrl: asset.url,
      imageName: asset.name,
      isFlipped: false,
      isMatched: false,
    });

    // Second card of the pair
    cards.push({
      id: cardId++,
      imageUrl: asset.url,
      imageName: asset.name,
      isFlipped: false,
      isMatched: false,
    });
  });

  // Shuffle the cards using Fisher-Yates algorithm
  return shuffleArray(cards);
}

/**
 * Shuffles an array using the Fisher-Yates algorithm
 * @param array Array to shuffle
 * @returns T[] New shuffled array
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

/**
 * Initializes the game by loading assets and creating shuffled card pairs
 * @returns Promise<Card[]> Array of shuffled cards ready for the game
 */
export async function initializeGameCards(): Promise<Card[]> {
  const bugAssets = await loadBugAssets();
  return createCardPairs(bugAssets);
}
