import type { ExercisePlay } from '../../../../../../../../../../shared/ExercisePlay/ExercisePlay';
import { otherSide } from '../../../../../../../../../../shared/otherSide/otherSide';
import { Side } from '../../../../../../../../../../shared/Side/Side';

type PromptText = {
  side: Side;
  heading: string;
  detail: string;
  ask: string;
  show: string;
  complete: string;
};

const NAMES: Record<Side, string> = { white: 'White', black: 'Black' };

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
  switch (type) {
    case 'line':
    case 'otherColour':
      return {
        side,
        heading: 'Your move',
        detail: `Play the line as ${NAMES[side]}`,
        ask: 'Play the move from your repertoire.',
        show: 'Show move',
        complete: 'Line complete',
      };
    case 'split':
      return {
        ...split,
        side: opponent,
        heading: `Find ${total} replies`,
        detail: `${NAMES[opponent]}'s moves in your repertoire`,
        ask: `What can ${NAMES[opponent]} play here?`,
      };
    case 'ownSplit':
      return {
        ...split,
        side,
        heading: `Find your ${total} moves`,
        detail: `Your moves as ${NAMES[side]} here`,
        ask: 'Which moves do you play here?',
      };
  }
}
