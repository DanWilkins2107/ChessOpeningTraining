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
