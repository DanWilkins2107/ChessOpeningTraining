import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { MoveTreePanel } from './MoveTreePanel';

it('offers Moves, Engine and Book tabs, opening on Moves', () => {
  // Given the move tree panel
  // When it renders
  render(<MoveTreePanel />);

  // Then it has the three tabs, with Moves selected
  expect(screen.getAllByRole('tab').map((tab) => tab.textContent)).toEqual([
    'Moves',
    'Engine',
    'Book',
  ]);
  expect(screen.getByRole('tab', { name: 'Moves' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
});

it.each([
  ['Moves', 'No moves yet'],
  ['Engine', 'No engine lines'],
  ['Book', 'No book moves'],
])('shows the %s empty state on its tab', (tab, emptyTitle) => {
  // Given the move tree panel
  render(<MoveTreePanel />);

  // When the tab is chosen
  fireEvent.click(screen.getByRole('tab', { name: tab }));

  // Then its own empty state shows
  expect(screen.getByRole('tabpanel')).toHaveTextContent(emptyTitle);
});

it('shows the engine it is given on the Engine tab', () => {
  // Given an engine to show
  render(<MoveTreePanel engine={<p>Stockfish</p>} />);

  // When the Engine tab is chosen
  fireEvent.click(screen.getByRole('tab', { name: 'Engine' }));

  // Then it shows the engine, not its empty state
  expect(screen.getByRole('tabpanel')).toHaveTextContent('Stockfish');
  expect(screen.getByRole('tabpanel')).not.toHaveTextContent('No engine lines');
});

it('shows the book it is given on the Book tab', () => {
  // Given a book to show
  render(<MoveTreePanel book={<p>e4 4.8m</p>} />);

  // When the Book tab is chosen
  fireEvent.click(screen.getByRole('tab', { name: 'Book' }));

  // Then it shows the book, not its empty state
  expect(screen.getByRole('tabpanel')).toHaveTextContent('e4 4.8m');
  expect(screen.getByRole('tabpanel')).not.toHaveTextContent('No book moves');
});

it('shows the moves it is given on the Moves tab', () => {
  // Given moves to show
  // When the panel renders with them
  render(<MoveTreePanel moves={<p>1. e4</p>} />);

  // Then the Moves tab shows them, not its empty state
  expect(screen.getByRole('tabpanel')).toHaveTextContent('1. e4');
  expect(screen.getByRole('tabpanel')).not.toHaveTextContent('No moves yet');
});
