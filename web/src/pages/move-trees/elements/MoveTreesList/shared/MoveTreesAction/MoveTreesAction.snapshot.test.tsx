import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoveTreesAction } from './MoveTreesAction';

describe('MoveTreesAction', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MoveTreesAction
        label="New thing"
        expanded={false}
        focus={false}
        onClick={() => {}}
      >
        +
      </MoveTreesAction>,
    );
    expect(container).toMatchSnapshot();
  });
});
