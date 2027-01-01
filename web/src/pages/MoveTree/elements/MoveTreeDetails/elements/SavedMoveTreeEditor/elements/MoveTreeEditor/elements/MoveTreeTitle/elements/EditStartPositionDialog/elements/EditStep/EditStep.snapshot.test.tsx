import { render, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { useStartPosition } from '../../../../../../../../../../../../../../shared/useStartPosition/useStartPosition';
import { EditStep } from './EditStep';

describe('EditStep', () => {
  it('matches snapshot', () => {
    const { result } = renderHook(() =>
      useStartPosition('4k3/8/8/8/8/8/8/4K3 w - - 0 1'),
    );
    const { container } = render(
      <EditStep
        treeName="Italian"
        titleId="title"
        side="white"
        startPosition={result.current}
        returnedFromReview={false}
        onCancel={() => {}}
        onUpdate={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
