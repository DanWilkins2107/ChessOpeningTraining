import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { EngineStatusLoading } from './EngineStatusLoading';

it('matches snapshot', () => {
  const { container } = render(<EngineStatusLoading />);
  expect(container).toMatchSnapshot();
});
