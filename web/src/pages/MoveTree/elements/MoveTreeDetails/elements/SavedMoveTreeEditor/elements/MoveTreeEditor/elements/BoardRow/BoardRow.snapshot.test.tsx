import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BoardRow } from './BoardRow';

describe('BoardRow', () => {
  it('matches snapshot', () => {
    const { container } = render(<BoardRow>Board</BoardRow>);
    expect(container).toMatchSnapshot();
  });
});
