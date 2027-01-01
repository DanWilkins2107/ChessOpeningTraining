import type { PlannedExercise } from './exercisesFor';

/** Shows once an exercise is done, to lead into the next. */
export function noteBefore({ kind, play }: PlannedExercise) {
  const two = play.toPlay.length === 2;
  switch (kind) {
    case 'line':
      return undefined;
    case 'again':
      return "That's your first line. Let's play it once more to help you remember it.";
    case 'theirs':
      return "Now let's play your opponent's moves, so you know what to expect.";
    case 'second':
      return "Your opponent won't always play those moves, so let's learn another line.";
    case 'secondFromStart':
      return "Now let's play your second line from the very first move, like in a real game.";
    case 'split':
      return `At one point, your opponent has ${two ? 'two' : 'three'} moves to choose from. Let's see if you can find ${two ? 'both' : 'all three'}.`;
    case 'splitAgain':
      return `One last time: can you still find ${two ? 'both' : 'all three'} of your opponent's moves?`;
  }
}
