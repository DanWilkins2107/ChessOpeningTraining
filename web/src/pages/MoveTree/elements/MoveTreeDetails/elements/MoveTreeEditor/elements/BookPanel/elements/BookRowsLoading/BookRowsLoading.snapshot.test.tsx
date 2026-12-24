import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BookRowsLoading } from './BookRowsLoading';

describe('BookRowsLoading', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <table>
        <tbody>
          <BookRowsLoading />
        </tbody>
      </table>,
    );
    expect(container).toMatchSnapshot();
  });
});
