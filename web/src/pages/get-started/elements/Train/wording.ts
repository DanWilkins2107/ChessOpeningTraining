import type { ExerciseKind } from './exercisesFor';

type Wording = Record<Exclude<ExerciseKind, 'line'>, string>;

// Three sets to choose between: ?wording=b or ?wording=c shows the others.
// Each shows once an exercise is done, to lead into the one it's named after.
export const WORDING: Record<'a' | 'b' | 'c', Wording> = {
  // Friendly: says what's next, and how it helps.
  a: {
    again:
      "That's your first line. Let's play it once more to help you remember it.",
    theirs:
      "That's your first line. Now let's play your opponent's moves, so you know what to expect.",
    second:
      "That's your first line. Your opponent won't always play those moves, so let's learn another.",
    split:
      "At one point, your opponent has two moves to choose from. Let's see if you can find both.",
  },
  // Short: only says what's next.
  b: {
    again: "Let's play that once more.",
    theirs: "Now let's play your opponent's moves.",
    second: "Now let's try another line.",
    split: "Now let's find both of your opponent's replies.",
  },
  // Why us: says how our training is different.
  c: {
    again:
      "We help you learn by playing the moves, not just reading them. Let's play that line once more.",
    theirs:
      "We train you on both sides, so your opponent's moves make sense too. Let's play theirs.",
    second:
      "We train you on every line in your move tree, not just the first. Let's try another.",
    split:
      "We train you to see what's coming. Can you find both moves your opponent could play?",
  },
};
