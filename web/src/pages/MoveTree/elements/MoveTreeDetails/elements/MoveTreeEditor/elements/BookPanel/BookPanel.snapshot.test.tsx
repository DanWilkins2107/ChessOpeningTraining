import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BookPanel } from './BookPanel';

describe('BookPanel', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <BookPanel
        moves={[
          { san: 'e4', white: 50, draws: 5, black: 45 },
          { san: 'd4', white: 40, draws: 20, black: 40 },
        ]}
        onPlay={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
