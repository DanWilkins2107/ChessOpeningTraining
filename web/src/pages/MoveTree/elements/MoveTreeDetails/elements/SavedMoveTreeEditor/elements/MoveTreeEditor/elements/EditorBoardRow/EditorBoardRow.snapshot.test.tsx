import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildEngine } from '../../shared/Engine/Engine.builder.test';
import { EditorBoardRow } from './EditorBoardRow';

describe('EditorBoardRow', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EditorBoardRow engine={buildEngine()} orientation="white" locked={false}>
        Board
      </EditorBoardRow>,
    );
    expect(container).toMatchSnapshot();
  });
});
