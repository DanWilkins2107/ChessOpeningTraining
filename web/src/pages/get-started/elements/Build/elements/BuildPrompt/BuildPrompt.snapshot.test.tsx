import { render, renderHook } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { OPENINGS } from '../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { useWalkthrough } from '../../shared/useWalkthrough/useWalkthrough';
import { BuildPrompt } from './BuildPrompt';

const [TREE] = OPENINGS;

describe('BuildPrompt', () => {
  it('matches snapshot', () => {
    const { result } = renderHook(() => useWalkthrough(TREE, false));
    const { container } = render(
      <BuildPrompt
        tree={TREE}
        walkthrough={result.current}
        onNext={() => {}}
      />,
      { wrapper: MemoryRouter },
    );
    expect(container).toMatchSnapshot();
  });
});
