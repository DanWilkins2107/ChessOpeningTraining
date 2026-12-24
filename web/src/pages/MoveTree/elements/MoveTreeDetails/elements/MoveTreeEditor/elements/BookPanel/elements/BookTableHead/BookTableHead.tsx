import './BookTableHead.css';

export function BookTableHead() {
  return (
    <thead className="book-table-head">
      <tr>
        <th scope="col">Move</th>
        <th scope="col">Games</th>
        <th scope="col" className="book-table-head-share">
          Share
        </th>
        <th scope="col" className="book-table-head-results">
          White / Draw / Black
        </th>
      </tr>
    </thead>
  );
}
