import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EngineStatus } from './EngineStatus';

describe('EngineStatus', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EngineStatus
        score={{ centipawns: 34 }}
        depth={12}
        maxDepth={30}
        searching
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
