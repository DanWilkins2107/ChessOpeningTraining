import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import {
  ENDGAMES,
  OPENINGS,
} from '../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { MiniBoard } from '../../../../shared/MiniBoard/MiniBoard';
import { TreeCard } from './TreeCard';

it.each([
  ['an opening five moves in', OPENINGS[0], 5],
  ['an endgame at its start', ENDGAMES[0], 0],
])('shows %s', (_, tree, movesShown) => {
  // Given a tree's board at that point
  const { container: board } = render(
    <MiniBoard tree={tree} movesShown={movesShown} />,
  );

  // When its card is shown
  const { container: card } = render(
    <TreeCard kind="Tree" tree={tree} onPick={() => {}} />,
  );

  // Then the card has the same board
  expect(card.querySelector('.mini-board')).toEqual(board.firstChild);
});
