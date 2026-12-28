import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ENDGAMES } from '../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { MiniBoard } from './MiniBoard';

describe('MiniBoard', () => {
  it('matches snapshot', () => {
    const { container } = render(<MiniBoard tree={ENDGAMES[0]} />);
    expect(container).toMatchSnapshot();
  });
});
