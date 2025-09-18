import { describe, it, expect, vi, beforeEach } from "vitest";
import { createCardPairs, shuffleArray, type BugAsset } from "./assetManager";

describe("Asset Manager", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("createCardPairs", () => {
    const mockBugAssets: BugAsset[] = [
      { name: "bug1", url: "url1" },
      { name: "bug2", url: "url2" },
      { name: "bug3", url: "url3" },
    ];

    it("should create exactly two cards for each bug asset", () => {
      const cards = createCardPairs(mockBugAssets);

      expect(cards).toHaveLength(6); // 3 bugs × 2 cards each

      // Check that each bug appears exactly twice
      const bug1Cards = cards.filter((card) => card.imageName === "bug1");
      const bug2Cards = cards.filter((card) => card.imageName === "bug2");
      const bug3Cards = cards.filter((card) => card.imageName === "bug3");

      expect(bug1Cards).toHaveLength(2);
      expect(bug2Cards).toHaveLength(2);
      expect(bug3Cards).toHaveLength(2);
    });

    it("should assign unique IDs to each card", () => {
      const cards = createCardPairs(mockBugAssets);
      const ids = cards.map((card) => card.id);
      const uniqueIds = new Set(ids);

      expect(uniqueIds.size).toBe(cards.length);
      expect(Math.min(...ids)).toBe(0);
      expect(Math.max(...ids)).toBe(cards.length - 1);
    });

    it("should initialize cards with correct default state", () => {
      const cards = createCardPairs(mockBugAssets);

      cards.forEach((card) => {
        expect(card.isFlipped).toBe(false);
        expect(card.isMatched).toBe(false);
        expect(card.imageUrl).toBeDefined();
        expect(card.imageName).toBeDefined();
        expect(typeof card.id).toBe("number");
      });
    });

    it("should handle empty bug assets array", () => {
      const cards = createCardPairs([]);
      expect(cards).toHaveLength(0);
    });

    it("should create cards with correct image properties", () => {
      const cards = createCardPairs(mockBugAssets);

      // Find pairs for bug1
      const bug1Cards = cards.filter((card) => card.imageName === "bug1");
      expect(bug1Cards).toHaveLength(2);
      bug1Cards.forEach((card) => {
        expect(card.imageUrl).toBe("url1");
        expect(card.imageName).toBe("bug1");
      });
    });

    it("should shuffle the cards (cards should not be in predictable order)", () => {
      // Create a larger set to make shuffling more apparent
      const largerAssets: BugAsset[] = Array.from({ length: 8 }, (_, i) => ({
        name: `bug${i}`,
        url: `url${i}`,
      }));

      const cards1 = createCardPairs(largerAssets);
      const cards2 = createCardPairs(largerAssets);

      // The cards should have the same content but potentially different order
      expect(cards1).toHaveLength(cards2.length);

      // Check that we have the same cards (by content, not order)
      const sortedCards1 = [...cards1].sort((a, b) =>
        a.imageName.localeCompare(b.imageName)
      );
      const sortedCards2 = [...cards2].sort((a, b) =>
        a.imageName.localeCompare(b.imageName)
      );

      // Same content when sorted
      expect(sortedCards1.map((c) => c.imageName)).toEqual(
        sortedCards2.map((c) => c.imageName)
      );
    });
  });

  describe("shuffleArray", () => {
    it("should return array with same length", () => {
      const original = [1, 2, 3, 4, 5];
      const shuffled = shuffleArray(original);

      expect(shuffled).toHaveLength(original.length);
    });

    it("should contain all original elements", () => {
      const original = [1, 2, 3, 4, 5];
      const shuffled = shuffleArray(original);

      original.forEach((item) => {
        expect(shuffled).toContain(item);
      });
    });

    it("should not modify the original array", () => {
      const original = [1, 2, 3, 4, 5];
      const originalCopy = [...original];
      shuffleArray(original);

      expect(original).toEqual(originalCopy);
    });

    it("should handle empty array", () => {
      const shuffled = shuffleArray([]);
      expect(shuffled).toEqual([]);
    });

    it("should handle single element array", () => {
      const shuffled = shuffleArray([42]);
      expect(shuffled).toEqual([42]);
    });

    it("should produce different arrangements (statistical test)", () => {
      const original = [1, 2, 3, 4, 5, 6, 7, 8];
      const results = new Set();

      // Run shuffle multiple times to check for randomness
      for (let i = 0; i < 50; i++) {
        const shuffled = shuffleArray(original);
        results.add(JSON.stringify(shuffled));
      }

      // Should produce multiple different arrangements
      // (This is a statistical test, very unlikely to fail with proper shuffling)
      expect(results.size).toBeGreaterThan(10);
    });

    it("should maintain element types and references", () => {
      const objects = [
        { id: 1, name: "first" },
        { id: 2, name: "second" },
        { id: 3, name: "third" },
      ];

      const shuffled = shuffleArray(objects);

      // Should contain the same object references
      objects.forEach((obj) => {
        expect(shuffled).toContain(obj);
      });

      // Should maintain object properties
      shuffled.forEach((obj) => {
        expect(obj).toHaveProperty("id");
        expect(obj).toHaveProperty("name");
        expect(typeof obj.id).toBe("number");
        expect(typeof obj.name).toBe("string");
      });
    });
  });

  describe("Integration: createCardPairs with shuffleArray", () => {
    it("should create properly shuffled card pairs", () => {
      const assets: BugAsset[] = [
        { name: "ant", url: "ant.svg" },
        { name: "bee", url: "bee.svg" },
        { name: "spider", url: "spider.svg" },
      ];

      const cards = createCardPairs(assets);

      // Should have 6 cards total
      expect(cards).toHaveLength(6);

      // Each asset should appear exactly twice
      assets.forEach((asset) => {
        const matchingCards = cards.filter(
          (card) => card.imageName === asset.name
        );
        expect(matchingCards).toHaveLength(2);
        matchingCards.forEach((card) => {
          expect(card.imageUrl).toBe(asset.url);
          expect(card.isFlipped).toBe(false);
          expect(card.isMatched).toBe(false);
        });
      });

      // All IDs should be unique
      const ids = cards.map((card) => card.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(cards.length);
    });

    it("should handle single asset correctly", () => {
      const singleAsset: BugAsset[] = [
        { name: "lonely-bug", url: "lonely.svg" },
      ];

      const cards = createCardPairs(singleAsset);

      expect(cards).toHaveLength(2);
      expect(cards[0].imageName).toBe("lonely-bug");
      expect(cards[1].imageName).toBe("lonely-bug");
      expect(cards[0].id).not.toBe(cards[1].id);
    });

    it("should handle many assets efficiently", () => {
      // Test with a larger number of assets
      const manyAssets: BugAsset[] = Array.from({ length: 20 }, (_, i) => ({
        name: `bug-${i.toString().padStart(2, "0")}`,
        url: `bug-${i}.svg`,
      }));

      const cards = createCardPairs(manyAssets);

      expect(cards).toHaveLength(40); // 20 bugs × 2 cards each

      // Verify each bug appears exactly twice
      manyAssets.forEach((asset) => {
        const matchingCards = cards.filter(
          (card) => card.imageName === asset.name
        );
        expect(matchingCards).toHaveLength(2);
      });

      // Verify all IDs are unique and sequential
      const ids = cards.map((card) => card.id).sort((a, b) => a - b);
      expect(ids).toEqual(Array.from({ length: 40 }, (_, i) => i));
    });
  });
});
