import test from "node:test";
import assert from "node:assert/strict";
import { createDeck, reshuffleUnmatched } from "../src/pages/student/games/memoryRules.js";

test("deck contains 18 unique cards and exactly two of each of nine faces", () => {
  const deck = createDeck();
  assert.equal(deck.length, 18);
  assert.equal(new Set(deck.map((card) => card.id)).size, 18);
  for (let face = 0; face < 9; face++) {
    assert.equal(deck.filter((card) => card.face === face).length, 2);
  }
});

test("reshuffling keeps matched cards in place and preserves every card", () => {
  const deck = createDeck();
  const matched = [0, 3, 7];
  const next = reshuffleUnmatched(deck, matched);
  deck.forEach((card, index) => {
    if (matched.includes(card.face)) assert.equal(next[index].id, card.id);
  });
  assert.deepEqual(next.map((card) => card.id).sort((a, b) => a - b), deck.map((card) => card.id).sort((a, b) => a - b));
  assert.ok(next.some((card, index) => card.face !== deck[index].face));
});
