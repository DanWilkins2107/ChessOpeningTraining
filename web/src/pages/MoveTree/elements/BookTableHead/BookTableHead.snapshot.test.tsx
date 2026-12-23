import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BookTableHead } from './BookTableHead';

describe('BookTableHead', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <table>
        <BookTableHead />
      </table>,
    );
    expect(container).toMatchSnapshot();
  });
});
