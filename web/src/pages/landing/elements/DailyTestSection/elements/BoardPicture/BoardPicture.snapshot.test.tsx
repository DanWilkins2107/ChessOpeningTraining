import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Side } from '../../../../../../shared/Side/Side';
import { BoardPicture } from './BoardPicture';

describe('BoardPicture', () => {
  it.each([Side.White, Side.Black])('matches snapshot from %s', (side) => {
    const { container } = render(
      <BoardPicture placement="k7/8/8/8/8/8/8/6RK" side={side} />,
    );
    expect(container).toMatchSnapshot();
  });
});
