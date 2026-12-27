import { shuffle } from "./memoryRules.js";

export function timeRemaining(deadline) {
  return Math.max(0, deadline - Date.now());
}

export function createQuestions() {
  const questions = [];
  function add(prompt, answer) {
    const offsets = shuffle([-4, -3, -2, -1, 1, 2, 3, 4]).slice(0, 2);
    questions.push({ prompt, answer, options: shuffle([answer, ...offsets.map((offset) => answer + offset)]) });
  }
  for (let i = 0; i < 10; i++) {
    add(`(${12 + i} + ${8 + i * 2}) × 3`, (20 + i * 3) * 3);
    add(`${(18 + i * 2) * 6} ÷ 6 + ${7 + i}`, 18 + i * 2 + 7 + i);
    add(`What is 25% of ${80 + i * 12}?`, (80 + i * 12) / 4);
    add(`What is ¾ of ${48 + i * 8}?`, (48 + i * 8) * 3 / 4);
    add(`Solve: ${3 + i}x + ${5 + i} = ${(3 + i) * (6 + i) + 5 + i}`, 6 + i);
  }
  return shuffle(questions);
}
