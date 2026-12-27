import { useEffect, useRef, useState } from "react";
import { Clock3, Play, RotateCcw, Trophy } from "lucide-react";
import { createQuestions, timeRemaining } from "./mathRules";
import { focus, muted, stage } from "./gameStyles";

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
  const badge = "grid h-16 w-16 place-items-center rounded-[1.3rem] bg-[linear-gradient(135deg,#2563eb,#1e40af)] text-white shadow-[0_8px_18px_#1d4ed835]";
  const primary = `inline-flex cursor-pointer items-center gap-2 rounded-[.9rem] bg-blue-700 px-5 py-3 font-[750] text-white hover:bg-blue-800 ${focus}`;
  return <div className="grid gap-4">
    {phase === "ready" ? <div className={`${stage} p-[clamp(1.5rem,5vw,3.5rem)]`}>
      <div className={badge}><Clock3 size={28} /></div>
      <div className="text-[1.3rem] font-extrabold">Ready for 30 seconds?</div>
      <p className={muted}>Answer as many questions as you can. Earn 1 point for each correct answer and 0 for a wrong answer.</p>
      <button type="button" className={primary} onClick={start}><Play size={18} /> Start challenge</button>
    </div> : phase === "finished" ? <div className={`${stage} p-[clamp(1.5rem,5vw,3.5rem)]`}>
      <div className={badge}><Trophy size={28} /></div>
      <div className="text-[1.3rem] font-extrabold">Challenge complete!</div>
      <div className="text-5xl leading-tight font-[850] text-[var(--accent)]">{score} <span className="text-base text-[var(--muted)]">points</span></div>
      <p className={muted}>{remaining === 0 ? "Time is up. " : ""}Attempted {answered} · {score} correct · {answered - score} wrong.</p>
      <button type="button" className={primary} onClick={start}><RotateCcw size={18} /> Play again</button>
    </div> : <>
      <div className="grid grid-cols-4 gap-[.65rem] max-[480px]:grid-cols-2 max-[480px]:gap-[.35rem] [&>div]:grid [&>div]:justify-items-center [&>div]:gap-1 [&>div]:rounded-2xl [&>div]:border [&>div]:border-[var(--border)] [&>div]:bg-[var(--surface)] [&>div]:px-1 [&>div]:py-[.85rem] [&_span]:inline-flex [&_span]:items-center [&_span]:gap-1 [&_span]:text-[.8rem] [&_span]:font-semibold [&_span]:text-[var(--muted)] [&_strong]:text-2xl [&_strong]:tabular-nums">
        <div><span><Clock3 size={16} /> Time left</span><strong>{seconds}s</strong></div>
        <div><span>Attempted</span><strong>{answered}</strong></div>
        <div><span>Correct</span><strong className="text-green-600 [.theme-dark_&]:text-green-300">{score}</strong></div>
        <div><span>Wrong</span><strong className="text-red-600 [.theme-dark_&]:text-red-300">{answered - score}</strong></div>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[var(--border)]" role="progressbar" aria-label="Time remaining" aria-valuemin={0} aria-valuemax={30} aria-valuenow={seconds}>
        <div className="h-full bg-[linear-gradient(90deg,#2563eb,#60a5fa)] transition-[width] duration-100 ease-linear motion-reduce:transition-none" style={{ width: `${remaining / duration * 100}%` }} />
      </div>
      <div className={`${stage} gap-4 p-[clamp(1.25rem,4vw,2.5rem)]`}>
        <span className="text-xs font-bold tracking-[.1em] text-[var(--muted)] uppercase">Choose one answer</span>
        <h2 className="mt-1 mb-3 text-[length:clamp(1.5rem,4vw,2.5rem)] font-extrabold tracking-[-.035em]">{question.prompt}</h2>
        <div className="grid w-[min(100%,38rem)] grid-cols-3 gap-3 max-[480px]:gap-1.5">
          {question.options.map((option, i) => {
            const correct = selected !== null && option === question.answer;
            const wrong = selected === option && option !== question.answer;
            return <button key={option} type="button" disabled={selected !== null}
              className={`relative flex cursor-pointer items-center justify-center gap-2 rounded-[.9rem] border border-[var(--border)] border-b-4 bg-blue-500/5 px-2 py-4 text-[var(--ink)] enabled:hover:border-blue-500 disabled:cursor-default max-[480px]:flex-col max-[480px]:gap-0.5 ${correct ? "border-b-green-600 bg-green-600/10" : ""} ${wrong ? "border-b-red-600 bg-red-600/10" : ""} ${focus}`}
              onClick={() => answer(option)} aria-label={`Option ${String.fromCharCode(65 + i)}: ${option}`}>
              <span className="text-xs font-bold text-[var(--muted)]">{String.fromCharCode(65 + i)}</span><strong className="text-xl">{option}</strong>
            </button>;
          })}
        </div>
        <p className={`min-h-[1.5em] text-sm ${muted}`} role="status">{selected === null ? "Choose quickly to earn points." : selected === question.answer ? "Correct! +1 point" : "Incorrect. The green answer is correct."}</p>
      </div>
    </>}
  </div>;
}
