import { ErrorMessage } from '../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import { BookRow } from './elements/BookRow/BookRow';
import { BookRowsLoading } from './elements/BookRowsLoading/BookRowsLoading';
import { BookTableHead } from './elements/BookTableHead/BookTableHead';
import { PanelEmptyState } from '../../../../../../../../shared/PanelEmptyState/PanelEmptyState';
import { gamesOf } from './shared/gamesOf/gamesOf';
import { useBookMoves } from './elements/useBookMoves/useBookMoves';
import './BookPanel.css';

type BookPanelProps = {
  line: string[];
  startFen?: string | null;
  onPlay: (san: string) => void;
};

export function BookPanel({ line, startFen, onPlay }: BookPanelProps) {
  const { data: moves, isError } = useBookMoves(line, startFen);

  if (isError) {
    return <ErrorMessage>Couldn't load book moves, try again</ErrorMessage>;
  }

  if (moves?.length === 0) {
    return (
      <PanelEmptyState
        title="No book moves"
        hint="This position isn't in the opening book."
      />
    );
  }

  const totalGames = moves?.reduce((sum, move) => sum + gamesOf(move), 0) ?? 0;

  return (
    <table className="book-panel">
      <BookTableHead />
      <tbody>
        {moves?.map((move) => (
          <BookRow
            key={move.san}
            move={move}
            totalGames={totalGames}
            onPlay={onPlay}
          />
        )) ?? <BookRowsLoading />}
      </tbody>
    </table>
  );
}
