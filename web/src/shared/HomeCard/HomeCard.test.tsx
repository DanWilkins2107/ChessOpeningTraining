import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { HomeCard } from './HomeCard';

it.each([
  ['accent', 'home-card home-card-accent'],
  ['ink', 'home-card home-card-ink'],
] as const)('colours a %s card', (tone, classes) => {
  // Given a card in that tone
  render(
    <HomeCard
      tone={tone}
      piece="rook"
      heading="Daily test"
      stats={[]}
      action={{ to: '/daily-test', label: 'Start test' }}
    />,
    { wrapper: MemoryRouter },
  );

  // When it renders

  // Then the card carries that tone's style
  expect(screen.getByRole('region', { name: 'Daily test' })).toHaveClass(
    classes,
    { exact: true },
  );
});

it('shows each stat and then its extra content above the action', () => {
  // Given a card with two stats and a progress bar
  render(
    <HomeCard
      tone="ink"
      piece="rook"
      heading="Daily test"
      stats={['First', 'Second']}
      action={{ to: '/daily-test', label: 'Resume test' }}
    >
      <progress aria-label="Lines done" value={3} max={10} />
    </HomeCard>,
    { wrapper: MemoryRouter },
  );

  // When it renders

  // Then the stats, the extra content and the action link appear in order
  const card = screen.getByRole('region', { name: 'Daily test' });
  expect(
    [...card.querySelectorAll('p, progress, a')].map(
      (element) => element.textContent || element.getAttribute('aria-label'),
    ),
  ).toEqual(['First', 'Second', 'Lines done', 'Resume test']);
  expect(screen.getByRole('link', { name: 'Resume test' })).toHaveAttribute(
    'href',
    '/daily-test',
  );
});

it('links to its secondary action after the main one', () => {
  // Given a card with a secondary action
  render(
    <HomeCard
      tone="accent"
      piece="rook"
      heading="Train"
      stats={[]}
      action={{ to: '/first', label: 'First' }}
      secondaryAction={{ to: '/second', label: 'Second' }}
    />,
    { wrapper: MemoryRouter },
  );

  // When it renders

  // Then both links appear in order, each to its own page
  expect(
    screen
      .getAllByRole('link')
      .map((link) => [link.textContent, link.getAttribute('href')]),
  ).toEqual([
    ['First', '/first'],
    ['Second', '/second'],
  ]);
});

it('covers the card with its link when asked to', () => {
  // Given a card whose link covers it
  render(
    <HomeCard
      tone="accent"
      piece="knight"
      heading="Train"
      stats={[]}
      action={{ to: '/train', label: 'Go to Training' }}
      linkCoversCard
    />,
    { wrapper: MemoryRouter },
  );

  // When it renders

  // Then the link's row is styled to cover the card
  expect(screen.getByRole('link').parentElement).toHaveClass(
    'home-card-actions home-card-actions-cover',
    { exact: true },
  );
});
