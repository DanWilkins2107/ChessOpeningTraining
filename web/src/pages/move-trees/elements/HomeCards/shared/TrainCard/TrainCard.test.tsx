import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { TrainCard } from './TrainCard';

it.each([
  [null, 0, 'Get started by training your moves'],
  [0, 0, '0 moves trained today'],
  [0, 1, '1 move trained today'],
  [0, 7, '7 moves trained today'],
  [1, 0, 'Last trained yesterday'],
  [5, 0, 'Last trained 5 days ago'],
])(
  'with %s days since training and %s moves today, says only "%s"',
  (days, moves, text) => {
    // Given a card for a user with that training progress
    render(
      <TrainCard daysSinceLastTrained={days} movesTrainedToday={moves} />,
      { wrapper: MemoryRouter },
    );

    // When the card renders

    // Then it shows that one line of progress and no other
    expect(screen.getByText(text)).toBeInTheDocument();
    expect(screen.getAllByText(/trained|get started/i)).toHaveLength(1);
  },
);

it('links its button to the train page', () => {
  // Given a card
  render(<TrainCard daysSinceLastTrained={null} movesTrainedToday={0} />, {
    wrapper: MemoryRouter,
  });

  // When the card renders

  // Then its action links to the train page
  expect(screen.getByRole('link', { name: 'Start training' })).toHaveAttribute(
    'href',
    '/train',
  );
});
