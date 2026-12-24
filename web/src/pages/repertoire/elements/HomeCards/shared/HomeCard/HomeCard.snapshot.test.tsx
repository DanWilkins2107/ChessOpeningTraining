import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import knight from '../../../../../../shared/pieces/bN.svg';
import { HomeCard } from './HomeCard';

describe('HomeCard', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <HomeCard
        tone="accent"
        piece={knight}
        heading="Train"
        stats={['Last trained today', '7 moves trained today']}
        action={{ to: '/train', label: 'Start training' }}
      />,
      { wrapper: MemoryRouter },
    );
    expect(container).toMatchSnapshot();
  });
});
