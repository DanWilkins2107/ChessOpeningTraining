import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildEngine } from '../Engine/Engine.builder.test';
import { EnginePanel } from './EnginePanel';

describe('EnginePanel', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EnginePanel
        fen="4k3/8/8/8/8/8/4P3/4K3 w - - 0 1"
        engine={buildEngine()}
        onHoverLine={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
