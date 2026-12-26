import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EditorBoardRow } from './EditorBoardRow';

describe('EditorBoardRow', () => {
  it('matches snapshot', () => {
    const { container } = render(<EditorBoardRow>Board</EditorBoardRow>);
    expect(container).toMatchSnapshot();
  });
});
