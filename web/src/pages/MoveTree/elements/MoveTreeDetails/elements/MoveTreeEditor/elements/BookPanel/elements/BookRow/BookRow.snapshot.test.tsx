import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BookRow } from './BookRow';

describe('BookRow', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <table>
        <tbody>
          <BookRow
            move={{ san: 'e4', white: 50, draws: 5, black: 45 }}
            totalGames={200}
            onPlay={() => {}}
          />
        </tbody>
      </table>,
    );
    expect(container).toMatchSnapshot();
  });
});
