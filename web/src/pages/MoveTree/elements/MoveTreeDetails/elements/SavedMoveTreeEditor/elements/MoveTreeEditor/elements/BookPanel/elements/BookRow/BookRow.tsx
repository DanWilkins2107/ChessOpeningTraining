import type { MouseEvent } from 'react';
import type { BookMove } from '../../../../shared/BookMove/BookMove';
import { ResultBar } from './elements/ResultBar/ResultBar';
import { gamesOf } from '../../shared/gamesOf/gamesOf';
import { percentOf } from './shared/percentOf/percentOf';
import './BookRow.css';

type BookRowProps = {
  move: BookMove;
  totalGames: number;
  onPlay: (san: string) => void;
};

const compactNumber = new Intl.NumberFormat('en-GB', {
  notation: 'compact',
  maximumFractionDigits: 1,
});

export function BookRow({ move, totalGames, onPlay }: BookRowProps) {
  const games = gamesOf(move);

  const play = (event: MouseEvent<HTMLElement>) => {
    // Playing a move replaces the rows, so a focused button would drop focus
    event.currentTarget
      .closest<HTMLElement>('[role="tabpanel"]')
      ?.focus({ preventScroll: true });
    onPlay(move.san);
  };

  return (
    // The button's clicks bubble up to the row, which plays the move
    <tr className="book-row" onClick={play}>
      <td>
        <button
          type="button"
          className="book-row-move"
          aria-label={`Play ${move.san}`}
        >
          {move.san}
        </button>
      </td>
      <td>{compactNumber.format(games)}</td>
      <td className="book-row-share">{percentOf(games, totalGames)}%</td>
      <td>
        <ResultBar move={move} />
      </td>
    </tr>
  );
}
