import type { ExercisePlay } from '../../../../../../../../shared/ExercisePlay/ExercisePlay';
import { otherSide } from '../../../../../../../../shared/otherSide/otherSide';
import { Side } from '../../../../../../../../shared/Side/Side';

type PromptText = {
  /** The side being played, which isn't always the repertoire's. */
  side: Side;
  heading: string;
  detail: string;
  ask: string;
};

const NAMES: Record<Side, string> = { white: 'White', black: 'Black' };

export function promptText({ type, side }: ExercisePlay): PromptText {
  if (type === 'otherColour') {
    const opponent = otherSide(side);
    return {
      side: opponent,
      heading: "Opponent's move",
      detail: `Play the line as ${NAMES[opponent]}`,
      ask: `What does ${NAMES[opponent]} play here?`,
    };
  }
  return {
    side,
    heading: 'Your move',
    detail: `Play the line as ${NAMES[side]}`,
    ask: 'Play the move from your repertoire.',
  };
}
