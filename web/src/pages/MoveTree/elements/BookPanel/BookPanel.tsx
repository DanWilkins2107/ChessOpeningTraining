import type { MouseEvent } from 'react';
import type { BookMove } from '../BookMove/BookMove';
import { PanelEmptyState } from '../PanelEmptyState/PanelEmptyState';
import { ResultBar } from '../ResultBar/ResultBar';
import { gamesOf } from '../gamesOf/gamesOf';
import { percentOf } from '../percentOf/percentOf';
import './BookPanel.css';

type BookPanelProps = { moves: BookMove[]; onPlay: (san: string) => void };

const compact = new Intl.NumberFormat('en-GB', {
  notation: 'compact',
  maximumFractionDigits: 1,
});

export function BookPanel({ moves, onPlay }: BookPanelProps) {
  if (moves.length === 0) {
    return (
      <PanelEmptyState
        title="No book moves"
        hint="This position isn't in the opening book."
      />
    );
  }

  const play = (event: MouseEvent<HTMLElement>, san: string) => {
    // Playing a move replaces the rows, so a focused button would drop focus
    event.currentTarget
      .closest<HTMLElement>('[role="tabpanel"]')
      ?.focus({ preventScroll: true });
    onPlay(san);
  };

  const total = moves.reduce((sum, move) => sum + gamesOf(move), 0);

  return (
    <table className="book-panel">
      <thead>
        <tr>
          <th scope="col">Move</th>
          <th scope="col">Games</th>
          <th scope="col" className="book-panel-share">
            Share
          </th>
          <th scope="col" className="book-panel-results">
            White / Draw / Black
          </th>
        </tr>
      </thead>
      <tbody>
        {moves.map((move) => (
          // The button's clicks bubble up to the row, which plays the move
          <tr key={move.san} onClick={(event) => play(event, move.san)}>
            <td>
              <button
                type="button"
                className="book-panel-move"
                aria-label={`Play ${move.san}`}
              >
                {move.san}
              </button>
            </td>
            <td>{compact.format(gamesOf(move))}</td>
            <td className="book-panel-share">
              {percentOf(gamesOf(move), total)}%
            </td>
            <td>
              <ResultBar move={move} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
