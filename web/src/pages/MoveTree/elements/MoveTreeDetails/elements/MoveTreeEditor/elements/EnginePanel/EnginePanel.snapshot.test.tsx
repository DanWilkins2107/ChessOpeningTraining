import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildEngine } from '../../shared/Engine/Engine.builder.test';
import { EnginePanel } from './EnginePanel';

describe('EnginePanel', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EnginePanel
        fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
        engine={buildEngine()}
        onHoverLine={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
