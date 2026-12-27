import { useEffect, useState } from "react";
import { Cloud, Gem, Heart, Leaf, Moon, Music, Star, Sun, Zap, RotateCcw } from "lucide-react";
import { createDeck, reshuffleUnmatched } from "./memoryRules";

const faces = [
  { name: "Star", Icon: Star, color: "#ca8a04", bg: "#fef9c3" },
  { name: "Moon", Icon: Moon, color: "#7c3aed", bg: "#ede9fe" },
  { name: "Sun", Icon: Sun, color: "#ea580c", bg: "#ffedd5" },
  { name: "Heart", Icon: Heart, color: "#db2777", bg: "#fce7f3" },
  { name: "Gem", Icon: Gem, color: "#0891b2", bg: "#cffafe" },
  { name: "Leaf", Icon: Leaf, color: "#15803d", bg: "#dcfce7" },
  { name: "Music", Icon: Music, color: "#4f46e5", bg: "#e0e7ff" },
  { name: "Lightning", Icon: Zap, color: "#b45309", bg: "#fef3c7" },
  { name: "Cloud", Icon: Cloud, color: "#0369a1", bg: "#e0f2fe" },
];

const newGame = () => ({ deck: createDeck(), selected: [], matched: [], moves: 0 });

export default function MemoryMatch() {
  const [game, setGame] = useState(newGame);
  const complete = game.matched.length === faces.length;
  const { selected, deck } = game;
  const isPair = selected.length === 2 && deck[selected[0]].face === deck[selected[1]].face;

  useEffect(() => {
    if (selected.length !== 2) return;
    const timer = window.setTimeout(() => {
      setGame((current) => {
        if (current.selected.length !== 2) return current;
        const [first, second] = current.selected.map((index) => current.deck[index]);
        const matched = first.face === second.face ? [...current.matched, first.face] : current.matched;
        return {
          ...current,
          matched,
          selected: [],
          deck: first.face === second.face ? reshuffleUnmatched(current.deck, matched) : current.deck,
        };
      });
    }, isPair ? 700 : 1000);
    return () => window.clearTimeout(timer);
  }, [selected, isPair]);

  function flip(index) {
    setGame((current) => {
      if (current.selected.length >= 2 || current.selected.includes(index) ||
          current.matched.includes(current.deck[index].face)) return current;
      return {
        ...current,
        selected: [...current.selected, index],
        moves: current.moves + (current.selected.length === 1 ? 1 : 0),
      };
    });
  }

  const status = complete ? "You found all nine pairs!" : selected.length === 2
    ? isPair ? "A match! Remaining cards will shuffle." : "No match. Try another pair."
    : selected.length === 1 ? "Choose a second card." : "Choose a card to flip.";

  return <div className="memory-game">
    <div className="game-scores memory-scores">
      <div><span>Pairs found</span><strong>{game.matched.length} / 9</strong></div>
      <div><span>Attempts</span><strong>{game.moves}</strong></div>
      <div><span>Cards left</span><strong>{18 - game.matched.length * 2}</strong></div>
    </div>
    <div className="game-stage memory-stage">
      <div className="game-status" role="status">{status}</div>
      <p className="game-hint">Find matching symbols. Unmatched cards shuffle after each pair you find.</p>
      <div className="memory-board" aria-label="Memory cards">
        {deck.map((card, index) => {
          const face = faces[card.face];
          const matched = game.matched.includes(card.face);
          const revealed = matched || selected.includes(index);
          return <button key={index} type="button"
            className={`memory-card ${revealed ? "memory-card--revealed" : ""} ${matched ? "memory-card--matched" : ""}`}
            onClick={() => flip(index)}
            disabled={matched || revealed || selected.length === 2}
            aria-label={`Card ${index + 1}, ${revealed ? face.name : "face down"}${matched ? ", matched" : ""}`}
            style={{ "--face-color": face.color, "--face-bg": face.bg }}>
            <span className="memory-card-inner" aria-hidden="true">
              <span className="memory-card-back"><span>✦</span></span>
              <span className="memory-card-front"><face.Icon strokeWidth={2.2} /><span>{face.name}</span></span>
            </span>
          </button>;
        })}
      </div>
      <button type="button" className="game-reset" onClick={() => setGame(newGame())}>
        <RotateCcw size={17} /> New round
      </button>
    </div>
  </div>;
}
