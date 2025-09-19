import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { Card } from "./index";
import { Card as CardType } from "../types/game";

describe("Card Integration", () => {
  it("can be imported and rendered from index", () => {
    const mockCard: CardType = {
      id: 1,
      imageUrl: "/test-bug.svg",
      imageName: "test-bug",
      isFlipped: false,
      isMatched: false,
    };

    const mockOnClick = vi.fn();

    render(<Card card={mockCard} onClick={mockOnClick} disabled={false} />);

    const cardElement = screen.getByRole("button");
    expect(cardElement).toBeInTheDocument();
    expect(cardElement).toHaveClass("card");
  });
});
