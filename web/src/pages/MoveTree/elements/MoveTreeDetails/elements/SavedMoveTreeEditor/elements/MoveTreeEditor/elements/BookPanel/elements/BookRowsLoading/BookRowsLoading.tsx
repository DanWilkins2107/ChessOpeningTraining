import { Skeleton } from '../../../../../../../../../../../../shared/Skeleton/Skeleton';
import './BookRowsLoading.css';

const PLACEHOLDER_ROWS = 5;

export function BookRowsLoading() {
  return (
    <tr>
      <td colSpan={4}>
        <div
          role="status"
          aria-label="Loading book moves"
          className="book-rows-loading"
        >
          {Array.from({ length: PLACEHOLDER_ROWS }, (_, row) => (
            <Skeleton key={row} className="book-rows-loading-row" />
          ))}
        </div>
      </td>
    </tr>
  );
}
