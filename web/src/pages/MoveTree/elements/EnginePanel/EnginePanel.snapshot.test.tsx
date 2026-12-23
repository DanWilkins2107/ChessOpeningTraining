import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildEngine } from '../Engine/Engine.builder.test';
import { EnginePanel } from './EnginePanel';

describe('EnginePanel', () => {
  it('matches snapshot', () => {
    const { container } = render(<EnginePanel engine={buildEngine()} />);
    expect(container).toMatchSnapshot();
  });
});
