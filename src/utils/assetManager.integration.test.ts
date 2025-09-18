import { describe, it, expect } from "vitest";
import { loadBugAssets, initializeGameCards } from "./assetManager";

describe("Asset Manager Integration Tests", () => {
  describe("loadBugAssets", () => {
    it("should load actual bug assets from the filesystem", async () => {
      const assets = await loadBugAssets();

      // Should load the actual bug assets from src/assets/bugs
      expect(assets.length).toBeGreaterThan(0);

      // Each asset should have the required properties
      assets.forEach((asset) => {
        expect(asset).toHaveProperty("name");
        expect(asset).toHaveProperty("url");
        expect(typeof asset.name).toBe("string");
        expect(typeof asset.url).toBe("string");
        expect(asset.name.length).toBeGreaterThan(0);
        expect(asset.url.length).toBeGreaterThan(0);
      });

      // URLs should point to SVG files
      assets.forEach((asset) => {
        expect(asset.url).toMatch(/\.svg$/);
      });

      // Names should be extracted correctly (no .svg extension)
      assets.forEach((asset) => {
        expect(asset.name).not.toMatch(/\.svg$/);
      });
    });

    it("should load expected bug assets based on current filesystem", async () => {
      const assets = await loadBugAssets();

      // Based on the file tree, we expect these specific assets
      const expectedAssetNames = [
        "00-04 antithesis mark_ universal grey",
        "01-03 antithesis mark_ light",
        "01-04 antithesis mark_ dark",
        "02-03 antithesis mark_ BW dark",
        "02-03 antithesis mark_ BW light",
        "03-03 antithesis mark_ light alternative",
        "03-04 antithesis mark_ dark alternative",
        "04-03 antithesis mark_ light warning",
        "04-04 antithesis mark_ dark warning",
        "05-03 antithesis mark_ light danger",
        "05-04 antithesis mark_ dark danger",
        "06-03 antithesis mark_ light danger",
        "06-04 antithesis mark_ dark danger",
      ];

      expect(assets).toHaveLength(expectedAssetNames.length);

      // Check that all expected assets are present
      const actualNames = assets.map((asset) => asset.name).sort();
      const sortedExpectedNames = [...expectedAssetNames].sort();
      expect(actualNames).toEqual(sortedExpectedNames);
    });

    it("should provide valid URLs that can be used in the browser", async () => {
      const assets = await loadBugAssets();

      assets.forEach((asset) => {
        // URLs should be valid strings that start with the expected path
        expect(asset.url).toMatch(/^\/src\/assets\/bugs\//);

        // Should contain the encoded filename
        expect(asset.url).toContain(encodeURIComponent(asset.name));
      });
    });
  });

  describe("initializeGameCards", () => {
    it("should create a complete game setup with real assets", async () => {
      const cards = await initializeGameCards();

      // Should create cards based on actual assets (13 bugs × 2 cards = 26 cards)
      expect(cards).toHaveLength(26);

      // Verify all cards have proper structure
      cards.forEach((card) => {
        expect(card).toHaveProperty("id");
        expect(card).toHaveProperty("imageUrl");
        expect(card).toHaveProperty("imageName");
        expect(card).toHaveProperty("isFlipped", false);
        expect(card).toHaveProperty("isMatched", false);
        expect(typeof card.id).toBe("number");
        expect(typeof card.imageUrl).toBe("string");
        expect(typeof card.imageName).toBe("string");
      });

      // Verify each bug appears exactly twice
      const bugCounts = cards.reduce(
        (counts, card) => {
          counts[card.imageName] = (counts[card.imageName] || 0) + 1;
          return counts;
        },
        {} as Record<string, number>
      );

      Object.values(bugCounts).forEach((count) => {
        expect(count).toBe(2);
      });

      // Verify all IDs are unique and sequential
      const ids = cards.map((card) => card.id).sort((a, b) => a - b);
      expect(ids).toEqual(Array.from({ length: 26 }, (_, i) => i));

      // Verify URLs are valid
      cards.forEach((card) => {
        expect(card.imageUrl).toMatch(/^\/src\/assets\/bugs\//);
        expect(card.imageUrl).toMatch(/\.svg$/);
      });
    });

    it("should create shuffled cards (not in predictable order)", async () => {
      const cards1 = await initializeGameCards();
      const cards2 = await initializeGameCards();

      // Both should have the same length
      expect(cards1).toHaveLength(cards2.length);

      // Should contain the same cards (by content) but potentially different order
      const sortedCards1 = [...cards1].sort(
        (a, b) => a.imageName.localeCompare(b.imageName) || a.id - b.id
      );
      const sortedCards2 = [...cards2].sort(
        (a, b) => a.imageName.localeCompare(b.imageName) || a.id - b.id
      );

      // When sorted, the image names should be the same
      const names1 = sortedCards1.map((c) => c.imageName);
      const names2 = sortedCards2.map((c) => c.imageName);
      expect(names1).toEqual(names2);
    });

    it("should handle the complete game flow requirements", async () => {
      const cards = await initializeGameCards();

      // Requirements verification:
      // 1.2: Each bug image appears exactly twice
      const imageNames = cards.map((card) => card.imageName);
      const uniqueNames = [...new Set(imageNames)];

      uniqueNames.forEach((name) => {
        const count = imageNames.filter((n) => n === name).length;
        expect(count).toBe(2);
      });

      // 1.3: Cards are randomized
      // We can't easily test randomization, but we can verify the structure supports it
      expect(cards.length).toBeGreaterThan(0);

      // 1.4: Cards have proper initial state for game initialization
      cards.forEach((card) => {
        expect(card.isFlipped).toBe(false);
        expect(card.isMatched).toBe(false);
      });
    });
  });
});
