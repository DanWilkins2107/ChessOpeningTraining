import type { ExercisePlay } from '../ExercisePlay/ExercisePlay';
import { otherSide } from '../otherSide/otherSide';
import type { Side } from '../Side/Side';
import { SIDE_NAMES } from './promptText.constants';

type PromptText = {
  sideToPlay: Side;
  heading: string;
  detail: string;
  question: string;
  show: string;
  complete: string;
};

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
        sideToPlay: side,
        heading: 'Your move',
        detail: `Play the line as ${SIDE_NAMES[side]}`,
        question: 'Play the move from your move tree.',
      };
    case 'otherColour':
      return {
        ...line,
        sideToPlay: opponent,
        heading: "Opponent's move",
        detail: `Play the line as ${SIDE_NAMES[opponent]}`,
        question: `What does ${SIDE_NAMES[opponent]} play here?`,
      };
    case 'split':
      return {
        ...split,
        sideToPlay: opponent,
        heading: `Find ${total} replies`,
        detail: `${SIDE_NAMES[opponent]}'s moves in your move trees`,
        question: `What can ${SIDE_NAMES[opponent]} play here?`,
      };
    case 'ownSplit':
      return {
        ...split,
        sideToPlay: side,
        heading: `Find your ${total} moves`,
        detail: `Your moves as ${SIDE_NAMES[side]} here`,
        question: 'Which moves do you play here?',
      };
  }
}
