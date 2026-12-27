import test from "node:test";
import assert from "node:assert/strict";
import { createQuestions } from "../src/pages/student/games/mathRules.js";

test("math challenge has 50 unique questions with three distinct choices and one correct answer", () => {
  const questions = createQuestions();
  assert.equal(questions.length, 50);
  assert.equal(new Set(questions.map((q) => q.prompt)).size, 50);
  for (const question of questions) {
    assert.equal(new Set(question.options).size, 3);
    assert.equal(question.options.filter((option) => option === question.answer).length, 1);
    assert.ok(Number.isInteger(question.answer));
    assert.ok(question.options.every((option) => Math.abs(option - question.answer) <= 4));
  }
});
