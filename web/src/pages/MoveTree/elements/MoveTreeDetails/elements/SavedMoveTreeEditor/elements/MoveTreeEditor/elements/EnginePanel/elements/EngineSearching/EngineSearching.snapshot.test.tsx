import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { EngineSearching } from './EngineSearching';

it('matches snapshot', () => {
  const { container } = render(<EngineSearching downloadPercent={42} />);
  expect(container).toMatchSnapshot();
});

it('matches snapshot once loaded', () => {
  const { container } = render(<EngineSearching downloadPercent={null} />);
  expect(container).toMatchSnapshot();
});
