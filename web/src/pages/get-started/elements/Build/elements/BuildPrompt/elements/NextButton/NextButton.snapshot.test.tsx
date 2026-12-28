import { render, renderHook } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { OPENINGS } from '../../../../../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { useWalkthrough } from '../../../../shared/useWalkthrough/useWalkthrough';
import { NextButton } from './NextButton';

const [TREE] = OPENINGS;

describe('NextButton', () => {
  it('matches snapshot', () => {
    const { result } = renderHook(() => useWalkthrough(TREE, false));
    const { container } = render(
      <NextButton walkthrough={result.current} onNext={() => {}} />,
      { wrapper: MemoryRouter },
    );
    expect(container).toMatchSnapshot();
  });
});
