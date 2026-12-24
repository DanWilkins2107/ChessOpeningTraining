import type { BookMove } from '../../shared/BookMove/BookMove';
import { BookRow } from './elements/BookRow/BookRow';
import { BookTableHead } from './elements/BookTableHead/BookTableHead';
import { PanelEmptyState } from '../../../../../../../../shared/PanelEmptyState/PanelEmptyState';
import { gamesOf } from './shared/gamesOf/gamesOf';
import './BookPanel.css';

type BookPanelProps = { moves: BookMove[]; onPlay: (san: string) => void };

export function BookPanel({ moves, onPlay }: BookPanelProps) {
  if (moves.length === 0) {
    return (
      <PanelEmptyState
        title="No book moves"
        hint="This position isn't in the opening book."
      />
    );
  }

  const totalGames = moves.reduce((sum, move) => sum + gamesOf(move), 0);

  return (
    <table className="book-panel">
      <BookTableHead />
      <tbody>
        {moves.map((move) => (
          <BookRow
            key={move.san}
            move={move}
            totalGames={totalGames}
            onPlay={onPlay}
          />
        ))}
      </tbody>
    </table>
  );
}
