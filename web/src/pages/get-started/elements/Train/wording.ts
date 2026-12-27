import type { ExerciseKind } from './exercisesFor';

type Words = { name: string; why: string; us: string };

export const INTRO =
  "Now we've created a move tree, we need to learn it. Let's start a training session to help you remember your moves.";

// Two sets to choose between: ?wording=b shows the second. `why` shows before
// the exercise, `us` once it's done.
export const WORDING: Record<'a' | 'b', Record<ExerciseKind, Words>> = {
  a: {
    line: {
      name: 'Play your moves',
      why: 'Playing from memory helps moves stick.',
      us: 'We play your opponent, so it feels like a real game.',
    },
    again: {
      name: 'Same line again',
      why: 'Once more, to make it stick.',
      us: 'Moves you miss come back more often.',
    },
    theirs: {
      name: 'Play their moves',
      why: 'Know their plan, and yours makes more sense.',
      us: 'We train both sides, not just yours.',
    },
    second: {
      name: 'Play another line',
      why: "Your opponent won't always play the same moves.",
      us: 'Moves you miss come back more often.',
    },
    split: {
      name: 'Find every reply',
      why: 'Which replies do you need to be ready for?',
      us: 'Now you know what to expect.',
    },
  },
  b: {
    line: {
      name: 'Play your moves',
      why: '',
      us: "That's your first line. We'll bring back any moves you miss.",
    },
    again: {
      name: 'Same line again',
      why: "Let's play it once more, so you remember it in a real game.",
      us: "Miss a move, and we'll ask you it more often until you know it.",
    },
    theirs: {
      name: 'Play their moves',
      why: "Now let's play your opponent's moves, so you know what's coming.",
      us: 'Now you know both sides of the line, not just your own.',
    },
    second: {
      name: 'Play another line',
      why: "Your opponent might play something else. Let's practise that too.",
      us: 'We train every line in your move tree, not just the first.',
    },
    split: {
      name: 'Find every reply',
      why: "Your opponent has a choice here. Let's find the replies in your move tree.",
      us: "Now you're ready for each of these in a real game.",
    },
  },
};
