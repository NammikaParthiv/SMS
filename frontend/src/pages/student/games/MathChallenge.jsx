import { useEffect, useRef, useState } from "react";
import { Clock3, Play, RotateCcw, Trophy } from "lucide-react";
import { createQuestions, timeRemaining } from "./mathRules";

const duration = 30000;

export default function MathChallenge() {
  const [phase, setPhase] = useState("ready");
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [selected, setSelected] = useState(null);
  const [remaining, setRemaining] = useState(duration);
  const deadline = useRef(0);
  const locked = useRef(false);

  function start() {
    setQuestions(createQuestions());
    setIndex(0);
    setScore(0);
    setAnswered(0);
    setSelected(null);
    setRemaining(duration);
    locked.current = false;
    deadline.current = Date.now() + duration;
    setPhase("playing");
  }

  useEffect(() => {
    if (phase !== "playing") return;
    function tick() {
      const left = timeRemaining(deadline.current);
      setRemaining(left);
      if (left === 0) setPhase("finished");
    }
    const timer = window.setInterval(tick, 100);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "playing" || selected === null) return;
    const timer = window.setTimeout(() => {
      if (timeRemaining(deadline.current) === 0) {
        setRemaining(0);
        setPhase("finished");
      } else if (index === questions.length - 1) {
        setPhase("finished");
      } else {
        setIndex((previous) => previous + 1);
        setSelected(null);
        locked.current = false;
      }
    }, 500);
    return () => window.clearTimeout(timer);
  }, [phase, selected, index, questions.length]);

  function answer(value) {
    if (locked.current || phase !== "playing") return;
    if (timeRemaining(deadline.current) === 0) {
      setRemaining(0);
      setPhase("finished");
      return;
    }
    locked.current = true;
    setSelected(value);
    setAnswered((previous) => previous + 1);
    if (value === questions[index].answer) setScore((previous) => previous + 1);
  }

  const question = questions[index];
  const seconds = Math.ceil(remaining / 1000);
  return <div className="math-game">
    {phase === "ready" ? <div className="game-stage math-intro">
      <div className="math-badge"><Clock3 size={28} /></div>
      <div className="game-status">Ready for 30 seconds?</div>
      <p className="game-hint">Answer as many questions as you can. Earn 1 point for each correct answer and 0 for a wrong answer.</p>
      <button type="button" className="math-primary" onClick={start}><Play size={18} /> Start challenge</button>
    </div> : phase === "finished" ? <div className="game-stage math-intro">
      <div className="math-badge"><Trophy size={28} /></div>
      <div className="game-status">Challenge complete!</div>
      <div className="math-final-score">{score} <span>points</span></div>
      <p className="game-hint">{remaining === 0 ? "Time is up. " : ""}Attempted {answered} · {score} correct · {answered - score} wrong.</p>
      <button type="button" className="math-primary" onClick={start}><RotateCcw size={18} /> Play again</button>
    </div> : <>
      <div className="math-stats">
        <div><span><Clock3 size={16} /> Time left</span><strong>{seconds}s</strong></div>
        <div><span>Attempted</span><strong>{answered}</strong></div>
        <div className="math-stat-correct"><span>Correct</span><strong>{score}</strong></div>
        <div className="math-stat-wrong"><span>Wrong</span><strong>{answered - score}</strong></div>
      </div>
      <div className="math-time-track" role="progressbar" aria-label="Time remaining" aria-valuemin={0} aria-valuemax={30} aria-valuenow={seconds}>
        <div style={{ width: `${remaining / duration * 100}%` }} />
      </div>
      <div className="game-stage math-question">
        <span className="math-question-label">Choose one answer</span>
        <h2>{question.prompt}</h2>
        <div className="math-options">
          {question.options.map((option, i) => {
            const correct = selected !== null && option === question.answer;
            const wrong = selected === option && option !== question.answer;
            return <button key={option} type="button" disabled={selected !== null}
              className={`math-option ${correct ? "math-option--correct" : ""} ${wrong ? "math-option--wrong" : ""}`}
              onClick={() => answer(option)} aria-label={`Option ${String.fromCharCode(65 + i)}: ${option}`}>
              <span>{String.fromCharCode(65 + i)}</span><strong>{option}</strong>
            </button>;
          })}
        </div>
        <p className="math-feedback" role="status">{selected === null ? "Choose quickly to earn points." : selected === question.answer ? "Correct! +1 point" : "Incorrect. The green answer is correct."}</p>
      </div>
    </>}
  </div>;
}
