import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { deepSidelines } from '../../../../../../../../tests-shared/deepSidelines';
import { editorState } from '../../../../../../../../tests-shared/editorState';
import { MoveList } from './MoveList';

describe('MoveList', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MoveList
        state={editorState(deepSidelines, ['e4', 'e5'])}
        setState={() => {}}
        onEditComment={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
