import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  editorState,
  ITALIAN,
} from '../../../../../../../../tests-shared/editorState';
import { EditingTools } from './EditingTools';

describe('EditingTools', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EditingTools
        state={editorState(ITALIAN, ['e4', 'c5'])}
        setState={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
