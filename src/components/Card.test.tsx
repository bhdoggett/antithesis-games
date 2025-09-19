import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Card from "./Card";
import { Card as CardType } from "../types/game";

// Mock card data for testing
const mockCard: CardType = {
  id: 1,
  imageUrl: "/test-bug.svg",
  imageName: "test-bug",
  isFlipped: false,
  isMatched: false,
};

const mockFlippedCard: CardType = {
  ...mockCard,
  id: 2,
  isFlipped: true,
};

const mockMatchedCard: CardType = {
  ...mockCard,
  id: 3,
  isFlipped: true,
  isMatched: true,
};

describe("Card Component", () => {
  describe("Rendering", () => {
    it("renders face-down card correctly", () => {
      const mockOnClick = vi.fn();
      render(<Card card={mockCard} onClick={mockOnClick} disabled={false} />);

      const cardElement = screen.getByRole("button");
      expect(cardElement).toBeInTheDocument();
      expect(cardElement).toHaveClass("card");
      expect(cardElement).not.toHaveClass("card--flipped");
      expect(cardElement).not.toHaveClass("card--matched");

      // Should show the back pattern
      expect(screen.getByText("?")).toBeInTheDocument();
      expect(cardElement).toHaveAttribute("aria-label", "Face-down card");
    });

    it("renders flipped card correctly", () => {
      const mockOnClick = vi.fn();
      render(
        <Card card={mockFlippedCard} onClick={mockOnClick} disabled={false} />
      );

      const cardElement = screen.getByRole("button");
      expect(cardElement).toHaveClass("card--flipped");
      expect(cardElement).toHaveAttribute("aria-label", "Bug card: test-bug");

      // Should show the bug image
      const image = screen.getByAltText("test-bug");
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute("src", "/test-bug.svg");
    });

    it("renders matched card correctly", () => {
      const mockOnClick = vi.fn();
      render(
        <Card card={mockMatchedCard} onClick={mockOnClick} disabled={false} />
      );

      const cardElement = screen.getByRole("button");
      expect(cardElement).toHaveClass("card--flipped");
      expect(cardElement).toHaveClass("card--matched");
      expect(cardElement).toHaveAttribute("aria-label", "Bug card: test-bug");
    });

    it("renders disabled card correctly", () => {
      const mockOnClick = vi.fn();
      render(<Card card={mockCard} onClick={mockOnClick} disabled={true} />);

      const cardElement = screen.getByRole("button");
      expect(cardElement).toHaveClass("card--disabled");
    });
  });

  describe("Click Handling", () => {
    it("calls onClick when face-down card is clicked", () => {
      const mockOnClick = vi.fn();
      render(<Card card={mockCard} onClick={mockOnClick} disabled={false} />);

      const cardElement = screen.getByRole("button");
      fireEvent.click(cardElement);

      expect(mockOnClick).toHaveBeenCalledWith(1);
      expect(mockOnClick).toHaveBeenCalledTimes(1);
    });

    it("does not call onClick when flipped card is clicked", () => {
      const mockOnClick = vi.fn();
      render(
        <Card card={mockFlippedCard} onClick={mockOnClick} disabled={false} />
      );

      const cardElement = screen.getByRole("button");
      fireEvent.click(cardElement);

      expect(mockOnClick).not.toHaveBeenCalled();
    });

    it("does not call onClick when matched card is clicked", () => {
      const mockOnClick = vi.fn();
      render(
        <Card card={mockMatchedCard} onClick={mockOnClick} disabled={false} />
      );

      const cardElement = screen.getByRole("button");
      fireEvent.click(cardElement);

      expect(mockOnClick).not.toHaveBeenCalled();
    });

    it("does not call onClick when card is disabled", () => {
      const mockOnClick = vi.fn();
      render(<Card card={mockCard} onClick={mockOnClick} disabled={true} />);

      const cardElement = screen.getByRole("button");
      fireEvent.click(cardElement);

      expect(mockOnClick).not.toHaveBeenCalled();
    });
  });

  describe("Keyboard Navigation", () => {
    it("calls onClick when Enter key is pressed on face-down card", () => {
      const mockOnClick = vi.fn();
      render(<Card card={mockCard} onClick={mockOnClick} disabled={false} />);

      const cardElement = screen.getByRole("button");
      fireEvent.keyDown(cardElement, { key: "Enter" });

      expect(mockOnClick).toHaveBeenCalledWith(1);
      expect(mockOnClick).toHaveBeenCalledTimes(1);
    });

    it("calls onClick when Space key is pressed on face-down card", () => {
      const mockOnClick = vi.fn();
      render(<Card card={mockCard} onClick={mockOnClick} disabled={false} />);

      const cardElement = screen.getByRole("button");
      fireEvent.keyDown(cardElement, { key: " " });

      expect(mockOnClick).toHaveBeenCalledWith(1);
      expect(mockOnClick).toHaveBeenCalledTimes(1);
    });

    it("does not call onClick when other keys are pressed", () => {
      const mockOnClick = vi.fn();
      render(<Card card={mockCard} onClick={mockOnClick} disabled={false} />);

      const cardElement = screen.getByRole("button");
      fireEvent.keyDown(cardElement, { key: "Tab" });
      fireEvent.keyDown(cardElement, { key: "Escape" });

      expect(mockOnClick).not.toHaveBeenCalled();
    });

    it("does not call onClick when keyboard is used on disabled card", () => {
      const mockOnClick = vi.fn();
      render(<Card card={mockCard} onClick={mockOnClick} disabled={true} />);

      const cardElement = screen.getByRole("button");
      fireEvent.keyDown(cardElement, { key: "Enter" });
      fireEvent.keyDown(cardElement, { key: " " });

      expect(mockOnClick).not.toHaveBeenCalled();
    });
  });

  describe("Accessibility", () => {
    it("has proper ARIA attributes for face-down card", () => {
      const mockOnClick = vi.fn();
      render(<Card card={mockCard} onClick={mockOnClick} disabled={false} />);

      const cardElement = screen.getByRole("button");
      expect(cardElement).toHaveAttribute("role", "button");
      expect(cardElement).toHaveAttribute("tabIndex", "0");
      expect(cardElement).toHaveAttribute("aria-label", "Face-down card");
    });

    it("has proper ARIA attributes for flipped card", () => {
      const mockOnClick = vi.fn();
      render(
        <Card card={mockFlippedCard} onClick={mockOnClick} disabled={false} />
      );

      const cardElement = screen.getByRole("button");
      expect(cardElement).toHaveAttribute("aria-label", "Bug card: test-bug");
    });

    it("has proper image alt text", () => {
      const mockOnClick = vi.fn();
      render(
        <Card card={mockFlippedCard} onClick={mockOnClick} disabled={false} />
      );

      const image = screen.getByAltText("test-bug");
      expect(image).toBeInTheDocument();
    });
  });

  describe("CSS Classes", () => {
    it("applies correct classes for different card states", () => {
      const mockOnClick = vi.fn();

      // Face-down card
      const { rerender } = render(
        <Card card={mockCard} onClick={mockOnClick} disabled={false} />
      );
      let cardElement = screen.getByRole("button");
      expect(cardElement).toHaveClass("card");
      expect(cardElement).not.toHaveClass(
        "card--flipped",
        "card--matched",
        "card--disabled"
      );

      // Flipped card
      rerender(
        <Card card={mockFlippedCard} onClick={mockOnClick} disabled={false} />
      );
      cardElement = screen.getByRole("button");
      expect(cardElement).toHaveClass("card", "card--flipped");
      expect(cardElement).not.toHaveClass("card--matched", "card--disabled");

      // Matched card
      rerender(
        <Card card={mockMatchedCard} onClick={mockOnClick} disabled={false} />
      );
      cardElement = screen.getByRole("button");
      expect(cardElement).toHaveClass("card", "card--flipped", "card--matched");
      expect(cardElement).not.toHaveClass("card--disabled");

      // Disabled card
      rerender(<Card card={mockCard} onClick={mockOnClick} disabled={true} />);
      cardElement = screen.getByRole("button");
      expect(cardElement).toHaveClass("card", "card--disabled");
      expect(cardElement).not.toHaveClass("card--flipped", "card--matched");
    });
  });
});
