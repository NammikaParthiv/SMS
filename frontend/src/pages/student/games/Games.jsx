import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Gamepad2, RotateCcw, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { getWinner, randomItem, winningLines } from "./gameRules";
import MemoryMatch from "./MemoryMatch";
import MathChallenge from "./MathChallenge";
import "./games.css";

const games = [
  { id: "tic-tac-toe", title: "Tic Tac Toe", description: "Three in a row wins. Can you outplay the computer?", tag: "Strategy", art: "tic" },
  { id: "rock-paper-scissors", title: "Rock Paper Scissors", description: "Pick your hand and see what your opponent throws.", tag: "Quick play", art: "rps" },
  { id: "memory-match", title: "Memory Match", description: "Flip 18 cards and find all nine matching pairs.", tag: "Memory", art: "memory" },
  { id: "math-challenge", title: "Math Challenge", description: "Solve as many questions as you can in 30 seconds.", tag: "Timed challenge", art: "math" },
];

function GameArt({ type }) {
  if (type === "math") return (
    <svg viewBox="0 0 260 150" aria-hidden="true" className="game-art-svg">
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
    <svg viewBox="0 0 260 150" aria-hidden="true" className="game-art-svg">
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
    <svg viewBox="0 0 260 150" aria-hidden="true" className="game-art-svg">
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
    <svg viewBox="0 0 260 150" aria-hidden="true" className="game-art-svg">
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
    <section className="games-shell">
      <div className="games-hero">
        <div className="games-eyebrow"><Gamepad2 size={16} /> Student lounge</div>
        <h1>Games corner</h1>
        <p>Take a quick break and challenge yourself or the computer. Pick a game to get started.</p>
        <div className="hero-decoration" aria-hidden="true"><Gamepad2 /></div>
      </div>
      <div className="games-section-heading">
        <div><h2>Choose a game</h2><p>Pick a game and start playing.</p></div>
        <span className="games-count">{games.length} games</span>
      </div>
      <div className="games-grid">
        {games.map((game) => (
          <Link key={game.id} to={`/games/${game.id}`} className={`game-card game-card--${game.art}`}>
            <div className="game-card-art"><GameArt type={game.art} /></div>
            <div className="game-card-body">
              <span className="game-tag">{game.tag}</span>
              <h3>{game.title}</h3>
              <p>{game.description}</p>
              <span className="game-card-action">Play game <ArrowUpRight size={17} /></span>
            </div>
          </Link>
        ))}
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

function Score({ scores }) {
  return <div className="game-scores">
    <div><span>You</span><strong>{scores.player}</strong></div>
    <div><span>Draws</span><strong>{scores.draw}</strong></div>
    <div><span>Computer</span><strong>{scores.computer}</strong></div>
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
    <div className="game-stage">
      <div className="game-status" role="status">{result}</div>
      <p className="game-hint">You are X. The computer is O.</p>
      <div className="tic-board">
        {board.map((cell, index) => (
          <button key={index} type="button" onClick={() => play(index)}
            disabled={Boolean(cell) || pending || finished}
            className={`tic-cell ${cell ? `tic-cell--${cell}` : ""} ${finished && line?.includes(index) ? "tic-cell--win" : ""}`}
            aria-label={`Row ${Math.floor(index / 3) + 1}, column ${index % 3 + 1}${cell ? `, ${cell}` : ", empty"}`}>
            {cell || ""}
          </button>
        ))}
      </div>
      <button type="button" className="game-reset" onClick={reset}><RotateCcw size={17} /> New round</button>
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
    <div className="game-stage">
      <div className="game-status" role="status">{round ? round.result : "Choose your hand"}</div>
      <p className="game-hint">{round ? `You chose ${round.player}. Computer chose ${round.computer}.` : "Rock beats scissors, scissors beats paper, paper beats rock."}</p>
      <div className="rps-arena">
        <div><span className="rps-hand">{round ? icon(round.player) : "?"}</span><strong>You</strong></div>
        <span className="rps-versus">VS</span>
        <div><span className="rps-hand">{round ? icon(round.computer) : "?"}</span><strong>Computer</strong></div>
      </div>
      <div className="rps-choices">
        {choices.map((choice) => <button key={choice.name} type="button" onClick={() => play(choice.name)}>
          <span aria-hidden="true">{choice.icon}</span>{choice.name}
        </button>)}
      </div>
      {round && <button type="button" className="game-reset" onClick={() => { setRound(null); setScores(emptyScores()); }}><RotateCcw size={17} /> Reset score</button>}
    </div>
  </>;
}

export function GamePlayPage() {
  const { gameId } = useParams();
  const game = games.find((item) => item.id === gameId);
  return <section className={`games-shell game-play ${game ? `game-card--${game.art}` : ""}`}>
    <Link to="/games" className="games-back"><ArrowLeft size={17} /> All games</Link>
    {game ? <>
      <div className="game-play-heading">
        <span className="game-tag"><Sparkles size={14} /> {game.tag}</span>
        <h1>{game.title}</h1>
        <p>{game.description}</p>
      </div>
      {game.id === "tic-tac-toe" ? <TicTacToe /> : game.id === "memory-match" ? <MemoryMatch /> : game.id === "math-challenge" ? <MathChallenge /> : <RockPaperScissors />}
    </> : <div className="game-stage"><h1>Game not found</h1><p>Choose a game from the games corner.</p></div>}
  </section>;
}
