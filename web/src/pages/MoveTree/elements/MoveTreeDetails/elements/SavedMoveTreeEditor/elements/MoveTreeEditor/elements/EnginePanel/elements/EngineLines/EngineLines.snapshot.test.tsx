import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildEngine } from '../../../../shared/Engine/Engine.builder.test';
import { EngineLines } from './EngineLines';

describe('EngineLines', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EngineLines
        fen="4k3/8/8/8/8/8/4P3/4K3 w - - 0 1"
        lines={buildEngine().lines}
        onHoverLine={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
