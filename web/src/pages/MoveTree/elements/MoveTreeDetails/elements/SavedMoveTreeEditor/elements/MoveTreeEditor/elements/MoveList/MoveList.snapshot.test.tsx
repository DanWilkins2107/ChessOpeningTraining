import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { deepSidelines } from '../../../../../../../../tests-shared/deepSidelines';
import { MoveList } from './MoveList';

describe('MoveList', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MoveList
        tree={deepSidelines}
        current={['e4', 'e5']}
        onJump={() => {}}
        onEditComment={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
