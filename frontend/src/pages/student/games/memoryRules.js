export function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function createDeck() {
  return shuffle(Array.from({ length: 9 }, (_, face) => [
    { id: face * 2, face },
    { id: face * 2 + 1, face },
  ]).flat());
}

// Keep completed pairs visible while redistributing the remaining cards.
export function reshuffleUnmatched(deck, matchedFaces) {
  const matched = new Set(matchedFaces);
  const open = deck.filter((card) => !matched.has(card.face));
  const shuffled = shuffle(open);
  if (shuffled.length > 1 && shuffled.every((card, index) => card.face === open[index].face)) {
    const different = shuffled.findIndex((card) => card.face !== shuffled[0].face);
    if (different !== -1) {
      [shuffled[0], shuffled[different]] = [shuffled[different], shuffled[0]];
    }
  }
  let index = 0;
  return deck.map((card) => matched.has(card.face) ? card : shuffled[index++]);
}
