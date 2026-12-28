// PROTOTYPE: made-up numbers. The real ones come from the user's confidences.
const FAKE: Record<string, number | null> = {
  'Evans Gambit': 82,
  'Giuoco Piano': 46,
  'Two Knights Defence': 12,
  'London System': 100,
  'Caro-Kann Advance': 64,
  'French Defence, Winawer Variation with 7.Qg4': 31,
  'Najdorf Sicilian': 0,
  'Scotch Game': null,
};

// null: the move tree has no moves yet.
export const fakeLearned = (name: string): number | null =>
  name in FAKE ? FAKE[name] : 50;
