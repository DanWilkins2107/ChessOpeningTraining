import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { EngineSearching } from './EngineSearching';

it('matches snapshot', () => {
  const { container } = render(<EngineSearching loaded={false} />);
  expect(container).toMatchSnapshot();
});

it('matches snapshot once loaded', () => {
  const { container } = render(<EngineSearching loaded />);
  expect(container).toMatchSnapshot();
});
