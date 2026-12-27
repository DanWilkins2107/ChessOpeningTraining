import type { ExercisePlay } from '../../../../../../../../shared/ExercisePlay/ExercisePlay';
import { otherSide } from '../../../../../../../../shared/otherSide/otherSide';
import { Side } from '../../../../../../../../shared/Side/Side';

type PromptText = {
  /** The side being played, which isn't always the repertoire's. */
  side: Side;
  heading: string;
  detail: string;
  question: string;
  show: string;
  complete: string;
};

const SIDE_NAMES: Record<Side, string> = { white: 'White', black: 'Black' };

export function promptText({
  type,
  side,
  toPlay,
  done,
}: ExercisePlay): PromptText {
  const opponent = otherSide(side);
  const total = toPlay.length + done.length;
  const split = {
    show: toPlay.length > 1 ? 'Show moves' : 'Show move',
    complete: 'Split complete',
  };
  const line = { show: 'Show move', complete: 'Line complete' };
  switch (type) {
    case 'line':
      return {
        ...line,
        side,
        heading: 'Your move',
        detail: `Play the line as ${SIDE_NAMES[side]}`,
        question: 'Play the move from your repertoire.',
      };
    case 'otherColour':
      return {
        ...line,
        side: opponent,
        heading: "Opponent's move",
        detail: `Play the line as ${SIDE_NAMES[opponent]}`,
        question: `What does ${SIDE_NAMES[opponent]} play here?`,
      };
    case 'split':
      return {
        ...split,
        side: opponent,
        heading: `Find ${total} replies`,
        detail: `${SIDE_NAMES[opponent]}'s moves in your repertoire`,
        question: `What can ${SIDE_NAMES[opponent]} play here?`,
      };
    case 'ownSplit':
      return {
        ...split,
        side,
        heading: `Find your ${total} moves`,
        detail: `Your moves as ${SIDE_NAMES[side]} here`,
        question: 'Which moves do you play here?',
      };
  }
}
