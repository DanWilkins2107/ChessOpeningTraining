import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EmptyMoveTrees } from './EmptyMoveTrees';

describe('EmptyMoveTrees', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EmptyMoveTrees onCreateMoveTree={() => {}} onCreateFolder={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
