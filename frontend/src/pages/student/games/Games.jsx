import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Gamepad2, RotateCcw, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { getWinner, randomItem, winningLines } from "./gameRules";
import MemoryMatch from "./MemoryMatch";
import MathChallenge from "./MathChallenge";
import { cardThemes, focus, heading, muted, reset as resetButton, scores, shell, stage, tag } from "./gameStyles";

const games = [
  { id: "tic-tac-toe", title: "Tic Tac Toe", description: "Three in a row wins. Can you outplay the computer?", tag: "Strategy", art: "tic" },
  { id: "rock-paper-scissors", title: "Rock Paper Scissors", description: "Pick your hand and see what your opponent throws.", tag: "Quick play", art: "rps" },
  { id: "memory-match", title: "Memory Match", description: "Flip 18 cards and find all nine matching pairs.", tag: "Memory", art: "memory" },
  { id: "math-challenge", title: "Math Challenge", description: "Solve as many questions as you can in 30 seconds.", tag: "Timed challenge", art: "math" },
];

function GameArt({ type }) {
  if (type === "math") return (
    <svg viewBox="0 0 260 150" aria-hidden="true" className="h-44 w-[min(100%,20rem)] max-sm:h-34">
      <g transform="rotate(-9 104 75)">
        <rect x="70" y="20" width="72" height="110" rx="16" fill="#1e3a8a" opacity=".25" transform="translate(4 5)" />
        <rect x="70" y="20" width="72" height="110" rx="16" fill="#eff6ff" stroke="#60a5fa" strokeWidth="2" />
        <rect x="81" y="32" width="50" height="25" rx="6" fill="#bfdbfe" />
        <g fill="#3b82f6"><rect x="82" y="68" width="13" height="13" rx="4" /><rect x="100" y="68" width="13" height="13" rx="4" /><rect x="118" y="68" width="13" height="13" rx="4" /><rect x="82" y="88" width="13" height="13" rx="4" /><rect x="100" y="88" width="13" height="13" rx="4" /></g>
        <rect x="118" y="88" width="13" height="29" rx="4" fill="#1d4ed8" />
      </g>
      <circle cx="172" cy="68" r="28" fill="#1d4ed8" />
      <path d="M172 51v18l11 7" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="42" cy="43" r="5" fill="#60a5fa" />
    </svg>
  );
  if (type === "memory") return (
    <svg viewBox="0 0 260 150" aria-hidden="true" className="h-44 w-[min(100%,20rem)] max-sm:h-34">
      <g transform="rotate(-13 96 74)">
        <rect x="65" y="24" width="66" height="100" rx="14" fill="#14532d" opacity=".25" transform="translate(4 5)" />
        <rect x="65" y="24" width="66" height="100" rx="14" fill="#bbf7d0" stroke="#4ade80" strokeWidth="2" />
        <path d="m98 48 6 15 16 6-16 6-6 16-6-16-16-6 16-6z" fill="#15803d" />
      </g>
      <g transform="rotate(12 154 76)">
        <rect x="122" y="26" width="66" height="100" rx="14" fill="#14532d" opacity=".25" transform="translate(4 5)" />
        <rect x="122" y="26" width="66" height="100" rx="14" fill="#f0fdf4" stroke="#4ade80" strokeWidth="2" />
        <path d="m155 50 6 15 16 6-16 6-6 16-6-16-16-6 16-6z" fill="#15803d" />
      </g>
      <circle cx="43" cy="46" r="5" fill="#4ade80" /><circle cx="211" cy="103" r="4" fill="#15803d" />
    </svg>
  );
  return type === "tic" ? (
    <svg viewBox="0 0 260 150" aria-hidden="true" className="h-44 w-[min(100%,20rem)] max-sm:h-34">
      <g transform="translate(74 10) rotate(-9 55 60)">
        <rect x="5" y="7" width="112" height="112" rx="21" fill="#312e81" opacity=".3" transform="translate(5 7)" />
        <rect x="5" y="7" width="112" height="112" rx="21" fill="#eef2ff" stroke="#a5b4fc" strokeWidth="2" />
        <path d="M42 20v86M79 20v86M18 44h86M18 81h86" stroke="#a5b4fc" strokeWidth="3" strokeLinecap="round" />
        <g stroke="#4f46e5" strokeWidth="6" strokeLinecap="round">
          <path d="m21 23 13 13m0-13L21 36m66 48 13 13m0-13L87 97" />
        </g>
        <g stroke="#f97316" strokeWidth="6" fill="none">
          <circle cx="60" cy="62" r="9" /><circle cx="96" cy="28" r="9" />
        </g>
      </g>
      <path d="m49 42 3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#818cf8" />
      <circle cx="204" cy="100" r="5" fill="#a78bfa" />
      <path d="m208 30 2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#6366f1" />
    </svg>
  ) : (
    <svg viewBox="0 0 260 150" aria-hidden="true" className="h-44 w-[min(100%,20rem)] max-sm:h-34">
      <g transform="rotate(-14 83 77)">
        <rect x="51" y="31" width="66" height="91" rx="17" fill="#c2410c" opacity=".25" transform="translate(4 5)" />
        <rect x="51" y="31" width="66" height="91" rx="17" fill="#fff7ed" stroke="#fdba74" strokeWidth="2" />
        <text x="84" y="88" textAnchor="middle" fontSize="35">✊</text>
      </g>
      <g transform="rotate(10 151 72)">
        <rect x="118" y="21" width="70" height="100" rx="17" fill="#c2410c" opacity=".25" transform="translate(4 5)" />
        <rect x="118" y="21" width="70" height="100" rx="17" fill="#ffedd5" stroke="#fb923c" strokeWidth="2" />
        <text x="153" y="81" textAnchor="middle" fontSize="39">✌️</text>
      </g>
      <path d="m35 34 3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fb923c" />
      <circle cx="211" cy="94" r="5" fill="#fb923c" />
    </svg>
  );
}

export function GamesPage() {
  return (
    <section className={shell}>
      <div className="relative isolate overflow-hidden rounded-[1.75rem] p-[clamp(1.5rem,4vw,3rem)] text-white shadow-[0_12px_30px_#263b7626] max-sm:rounded-[1.25rem] [background:linear-gradient(115deg,#173c70_0%,#3949a3_56%,#7046a6_100%)]">
        <div className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(circle_at_86%_20%,#ffffff25_0_3px,transparent_4px),radial-gradient(circle_at_92%_75%,#ffffff20_0_5px,transparent_6px)]" />
        <div className="inline-flex items-center gap-[.4rem] rounded-full bg-white/15 px-3 py-[.4rem] text-[.76rem] font-[750] tracking-[.04em]"><Gamepad2 size={16} /> Student lounge</div>
        <h1 className={heading}>Games corner</h1>
        <p className="max-w-140 leading-[1.6] text-[#e3ebff]">Take a quick break and challenge yourself or the computer. Pick a game to get started.</p>
        <div className="absolute top-[13%] right-[5%] -z-10 grid aspect-square w-[clamp(5rem,15vw,11rem)] rotate-12 place-items-center rounded-[28%] border border-white/20 bg-white/10 text-white/80 max-sm:opacity-25" aria-hidden="true"><Gamepad2 className="h-[62%] w-[62%] stroke-[1.3]" /></div>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div><h2 className="text-[1.55rem] font-extrabold tracking-[-.035em]">Choose a game</h2><p className={`mt-1 ${muted}`}>Pick a game and start playing.</p></div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        {games.map((game) => {
          const theme = cardThemes[game.art];
          return <Link key={game.id} to={`/games/${game.id}`} className={`${theme.accent} flex flex-col overflow-hidden rounded-3xl border border-(--border) bg-(--surface) text-(--ink) no-underline shadow-[0_5px_16px_#2336590d] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_14px_26px_#23365922] motion-reduce:transform-none motion-reduce:transition-none ${focus}`}>
            <div className={`grid min-h-32 place-items-center sm:min-h-40 ${theme.art}`}><GameArt type={game.art} /></div>
            <div className="flex flex-1 flex-col items-start p-4 sm:p-[1.35rem]">
              <span className={`${tag} ${theme.tag} ${theme.dark}`}>{game.tag}</span>
              <h3 className="mt-3 mb-[.15rem] text-[clamp(1.3rem,2.5vw,1.75rem)] font-extrabold tracking-[-.035em]">{game.title}</h3>
              <p className={`mt-1 ${muted}`}>{game.description}</p>
              <span className={`mt-5 inline-flex items-center gap-[.45rem] font-[750] text-(--card-accent) ${theme.dark}`}>Play game <ArrowUpRight size={17} /></span>
            </div>
          </Link>;
        })}
      </div>
    </section>
  );
}

const choices = [
  { name: "Rock", icon: "✊" },
  { name: "Paper", icon: "✋" },
  { name: "Scissors", icon: "✌️" },
];

function resultFor(player, computer) {
  if (player === computer) return "Draw";
  return (player === "Rock" && computer === "Scissors") ||
    (player === "Paper" && computer === "Rock") ||
    (player === "Scissors" && computer === "Paper") ? "You win" : "Computer wins";
}

function Score({ scores: values }) {
  return <div className={scores}>
    <div><span>You</span><strong>{values.player}</strong></div>
    <div><span>Draws</span><strong>{values.draw}</strong></div>
    <div><span>Computer</span><strong>{values.computer}</strong></div>
  </div>;
}

const emptyScores = () => ({ player: 0, draw: 0, computer: 0 });
function addScore(scores, result) {
  const key = result === "You win" ? "player" : result === "Draw" ? "draw" : "computer";
  return { ...scores, [key]: scores[key] + 1 };
}

function TicTacToe() {
  const [board, setBoard] = useState(() => Array(9).fill(null));
  const [scores, setScores] = useState(emptyScores);
  const [pending, setPending] = useState(false);
  const winner = getWinner(board);
  const draw = !winner && board.every(Boolean);
  const finished = Boolean(winner) || draw;
  const line = winningLines.find(([a, b, c]) => board[a] && board[a] === board[b] && board[a] === board[c]);

  useEffect(() => {
    if (!pending) return;
    const timer = window.setTimeout(() => {
      const available = board.flatMap((cell, index) => cell ? [] : [index]);
      if (!available.length) {
        setPending(false);
        return;
      }
      const next = [...board];
      next[randomItem(available)] = "O";
      setBoard(next);
      setPending(false);
      const outcome = getWinner(next);
      if (outcome || next.every(Boolean)) {
        setScores((previous) => addScore(previous, outcome === "O" ? "Computer wins" : outcome === "X" ? "You win" : "Draw"));
      }
    }, 420);
    return () => window.clearTimeout(timer);
  }, [pending, board]);

  function play(index) {
    if (pending || finished || board[index]) return;
    const next = [...board];
    next[index] = "X";
    setBoard(next);
    if (getWinner(next) || next.every(Boolean)) {
      setScores((previous) => addScore(previous, getWinner(next) === "X" ? "You win" : "Draw"));
    } else {
      setPending(true);
    }
  }

  function reset() {
    setPending(false);
    setBoard(Array(9).fill(null));
  }

  const result = winner === "X" ? "You win!" : winner === "O" ? "Computer wins!" : draw ? "It's a draw!" : pending ? "Computer is choosing a square…" : "Your turn";
  return <>
    <Score scores={scores} />
    <div className={stage}>
      <div className="text-[1.3rem] font-extrabold" role="status">{result}</div>
      <p className={muted}>You are X. The computer is O.</p>
      <div className="my-2 grid w-[min(100%,22rem)] grid-cols-3 gap-[.6rem] max-sm:gap-[.4rem]">
        {board.map((cell, index) => (
          <button key={index} type="button" onClick={() => play(index)}
            disabled={Boolean(cell) || pending || finished}
            className={`grid aspect-square cursor-pointer place-items-center rounded-2xl border border-(--border) bg-indigo-400/10 text-[clamp(2rem,8vw,3.6rem)] leading-none font-extrabold text-(--accent) enabled:hover:border-indigo-400 enabled:hover:bg-indigo-400/20 disabled:cursor-default ${cell === "O" ? "text-orange-600" : ""} ${finished && line?.includes(index) ? "border-green-500 bg-green-500/15" : ""} ${focus}`}
            aria-label={`Row ${Math.floor(index / 3) + 1}, column ${index % 3 + 1}${cell ? `, ${cell}` : ", empty"}`}>
            {cell || ""}
          </button>
        ))}
      </div>
      <button type="button" className={resetButton} onClick={reset}><RotateCcw size={17} /> New round</button>
    </div>
  </>;
}

function RockPaperScissors() {
  const [round, setRound] = useState(null);
  const [scores, setScores] = useState(emptyScores);
  function play(player) {
    const computer = randomItem(choices).name;
    const result = resultFor(player, computer);
    setRound({ player, computer, result });
    setScores((previous) => addScore(previous, result));
  }
  const icon = (name) => choices.find((choice) => choice.name === name)?.icon;
  return <>
    <Score scores={scores} />
    <div className={stage}>
      <div className="text-[1.3rem] font-extrabold" role="status">{round ? round.result : "Choose your hand"}</div>
      <p className={muted}>{round ? `You chose ${round.player}. Computer chose ${round.computer}.` : "Rock beats scissors, scissors beats paper, paper beats rock."}</p>
      <div className="my-2 grid w-[min(100%,26rem)] grid-cols-[1fr_auto_1fr] items-center gap-2 [&>div]:grid [&>div]:min-w-0 [&>div]:justify-items-center [&>div]:gap-[.45rem] [&_strong]:text-[.85rem] [&_strong]:font-semibold [&_strong]:text-(--muted)">
        <div><span className="grid aspect-square w-[min(100%,8rem)] place-items-center rounded-[1.3rem] border border-(--border) bg-indigo-400/10 text-[clamp(2rem,8vw,3.5rem)]">{round ? icon(round.player) : "?"}</span><strong>You</strong></div>
        <span className="text-xs font-extrabold text-(--muted)">VS</span>
        <div><span className="grid aspect-square w-[min(100%,8rem)] place-items-center rounded-[1.3rem] border border-(--border) bg-indigo-400/10 text-[clamp(2rem,8vw,3.5rem)]">{round ? icon(round.computer) : "?"}</span><strong>Computer</strong></div>
      </div>
      <div className="grid w-[min(100%,26rem)] grid-cols-3 gap-2">
        {choices.map((choice) => <button key={choice.name} type="button" onClick={() => play(choice.name)} className={`grid cursor-pointer justify-items-center gap-1 rounded-[.9rem] border border-(--border) bg-indigo-400/10 px-1 py-[.65rem] font-bold text-(--ink) hover:border-indigo-400 hover:bg-indigo-400/20 ${focus}`}>
          <span className="text-[1.65rem]" aria-hidden="true">{choice.icon}</span>{choice.name}
        </button>)}
      </div>
      {round && <button type="button" className={resetButton} onClick={() => { setRound(null); setScores(emptyScores()); }}><RotateCcw size={17} /> Reset score</button>}
    </div>
  </>;
}

export function GamePlayPage() {
  const { gameId } = useParams();
  const game = games.find((item) => item.id === gameId);
  const theme = game ? cardThemes[game.art] : null;
  return <section className={`${shell} ${theme?.accent || ""}`}>
    <Link to="/games" className={resetButton}><ArrowLeft size={17} /> All games</Link>
    {game ? <>
      <div>
        <span className={`${tag} ${theme.tag} ${theme.dark}`}><Sparkles size={14} /> {game.tag}</span>
        <h1 className={heading}>{game.title}</h1>
        <p className={muted}>{game.description}</p>
      </div>
      {game.id === "tic-tac-toe" ? <TicTacToe /> : game.id === "memory-match" ? <MemoryMatch /> : game.id === "math-challenge" ? <MathChallenge /> : <RockPaperScissors />}
    </> : <div className={stage}><h1>Game not found</h1><p>Choose a game from the games corner.</p></div>}
  </section>;
}

