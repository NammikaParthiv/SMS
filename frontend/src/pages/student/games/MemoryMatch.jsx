import { useEffect, useState } from "react";
import { Cloud, Gem, Heart, Leaf, Moon, Music, Star, Sun, Zap, RotateCcw } from "lucide-react";
import { createDeck, reshuffleUnmatched } from "./memoryRules";
import { focus, muted, reset, scores, stage } from "./gameStyles";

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

  return <div className="grid min-w-0 gap-5">
    <div className={scores}>
      <div><span>Pairs found</span><strong>{game.matched.length} / 9</strong></div>
      <div><span>Attempts</span><strong>{game.moves}</strong></div>
      <div><span>Cards left</span><strong>{18 - game.matched.length * 2}</strong></div>
    </div>
    <div className={`${stage} min-w-0 max-sm:p-[.65rem]`}>
      <div className="text-[1.3rem] font-extrabold" role="status">{status}</div>
      <p className={muted}>Find matching symbols. Unmatched cards shuffle after each pair you find.</p>
      <div className="my-2 grid w-[min(100%,48rem)] grid-cols-6 gap-[clamp(.3rem,1.3vw,.9rem)]" aria-label="Memory cards">
        {deck.map((card, index) => {
          const face = faces[card.face];
          const matched = game.matched.includes(card.face);
          const revealed = matched || selected.includes(index);
          return <button key={index} type="button"
            className={`relative block aspect-[4/5] min-h-0! w-full min-w-0 cursor-pointer rounded-[clamp(.45rem,1.5vw,1.1rem)] border-0 bg-transparent [perspective:900px] disabled:cursor-default ${focus}`}
            onClick={() => flip(index)}
            disabled={matched || revealed || selected.length === 2}
            aria-label={`Card ${index + 1}, ${revealed ? face.name : "face down"}${matched ? ", matched" : ""}`}
            style={{ "--face-color": face.color, "--face-bg": face.bg }}>
            <span className={`absolute inset-0 rounded-[inherit] [transform-style:preserve-3d] transition-transform duration-500 ease-[cubic-bezier(.2,.65,.25,1)] motion-reduce:transition-none ${revealed ? "[transform:rotateY(180deg)]" : ""}`} aria-hidden="true">
              <span className="absolute inset-0 grid place-items-center overflow-hidden rounded-[inherit] border border-red-400 bg-red-900 text-red-100 shadow-[0_3px_0_#601515,0_5px_10px_#7f1d1d30] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [background-image:linear-gradient(135deg,#ffffff0a_25%,transparent_25%_75%,#ffffff0a_75%),linear-gradient(45deg,#ffffff0a_25%,transparent_25%_75%,#ffffff0a_75%),linear-gradient(150deg,#b91c1c,#7f1d1d_75%)] [background-size:22px_22px,22px_22px,100%_100%]">
                <span className="grid aspect-square w-1/2 rotate-45 place-items-center rounded-[18%] border border-red-300/50 bg-[linear-gradient(145deg,#dc2626,#991b1b)] text-[length:clamp(.8rem,3vw,2rem)] shadow-[0_0_0_3px_#fecaca1c]">✦</span>
              </span>
              <span className={`absolute inset-0 flex flex-col items-center justify-center gap-[.3rem] overflow-hidden rounded-[inherit] border-2 border-[var(--face-color)] bg-[var(--face-bg)] text-[var(--face-color)] shadow-[0_3px_0_#0002] [backface-visibility:hidden] [-webkit-backface-visibility:hidden] [transform:rotateY(180deg)] max-sm:border ${matched ? "border-dashed" : ""}`}>
                <face.Icon strokeWidth={2.2} className="h-auto w-[42%] max-sm:w-[52%]" />
                <span className="text-[length:clamp(.65rem,1.4vw,.9rem)] font-[750] max-sm:hidden">{face.name}</span>
              </span>
            </span>
          </button>;
        })}
      </div>
      <button type="button" className={reset} onClick={() => setGame(newGame())}>
        <RotateCcw size={17} /> New round
      </button>
    </div>
  </div>;
}
