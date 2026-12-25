import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { buildEngine } from '../../../../shared/Engine/Engine.builder.test';
import { EngineOptions } from './EngineOptions';

describe('EngineOptions', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <EngineOptions settings={buildEngine().settings} onChange={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
