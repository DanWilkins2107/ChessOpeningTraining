import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildEngine } from '../../shared/Engine/Engine.builder.test';
import { BoardWithEvalBar } from './BoardWithEvalBar';

describe('BoardWithEvalBar', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <BoardWithEvalBar engine={buildEngine()} orientation="white">
        Board
      </BoardWithEvalBar>,
    );
    expect(container).toMatchSnapshot();
  });
});
