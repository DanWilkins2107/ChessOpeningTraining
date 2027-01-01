import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { EngineRow } from './EngineRow';

it('matches snapshot', () => {
  const { container } = render(
    <EngineRow value="+0.34" label="Depth 12" bar={<hr />} />,
  );
  expect(container).toMatchSnapshot();
});
