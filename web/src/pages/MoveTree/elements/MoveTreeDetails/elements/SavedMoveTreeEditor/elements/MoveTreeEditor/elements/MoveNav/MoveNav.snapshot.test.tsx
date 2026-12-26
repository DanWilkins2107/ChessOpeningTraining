import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  editorState,
  ITALIAN,
} from '../../../../../../../../tests-shared/editorState';
import { MoveNav } from './MoveNav';

describe('MoveNav', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MoveNav state={editorState(ITALIAN, [])} setState={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
