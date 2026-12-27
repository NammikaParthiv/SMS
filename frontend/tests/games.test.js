import test from "node:test";
import assert from "node:assert/strict";
import { getWinner, randomItem, winningLines } from "../src/pages/student/games/gameRules.js";

test("recognizes every winning line for either player", () => {
  for (const line of winningLines) {
    for (const mark of ["X", "O"]) {
      const board = Array(9).fill(null);
      line.forEach((index) => { board[index] = mark; });
      assert.equal(getWinner(board), mark);
    }
  }
});

test("unfinished and drawn boards have no winner", () => {
  assert.equal(getWinner(Array(9).fill(null)), null);
  assert.equal(getWinner(["X","O","X","X","O","O","O","X","X"]), null);
});

test("random selection uses the full available list", () => {
  const original = Math.random;
  try {
    for (const [value, expected] of [[0, 2], [0.4, 5], [0.999, 8]]) {
      Math.random = () => value;
      assert.equal(randomItem([2, 5, 8]), expected);
    }
  } finally {
    Math.random = original;
  }
});
