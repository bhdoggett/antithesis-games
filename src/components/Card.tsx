import React from "react";
import { CardProps } from "../types/game";
import "./Card.css";

const Card: React.FC<CardProps> = ({ card, onClick, disabled }) => {
  const handleClick = () => {
    if (!disabled && !card.isFlipped && !card.isMatched) {
      onClick(card.id);
    }
  };

  const getCardClassName = () => {
    const baseClass = "card";
    const classes = [baseClass];

    if (card.isFlipped || card.isMatched) {
      classes.push("card--flipped");
    }

    if (card.isMatched) {
      classes.push("card--matched");
    }

    if (disabled) {
      classes.push("card--disabled");
    }

    return classes.join(" ");
  };

  return (
    <div
      className={getCardClassName()}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label={
        card.isFlipped || card.isMatched
          ? `Bug card: ${card.imageName}`
          : "Face-down card"
      }
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <div className="card__inner">
        <div className="card__front">
          <div className="card__back-pattern">?</div>
        </div>
        <div className="card__back">
          <img
            src={card.imageUrl}
            alt={card.imageName}
            className="card__image"
          />
        </div>
      </div>
    </div>
  );
};

export default Card;
