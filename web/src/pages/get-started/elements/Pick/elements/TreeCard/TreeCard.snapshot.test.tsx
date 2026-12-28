import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ENDGAMES } from '../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { TreeCard } from './TreeCard';

describe('TreeCard', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <TreeCard kind="Endgame" tree={ENDGAMES[0]} onPick={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
