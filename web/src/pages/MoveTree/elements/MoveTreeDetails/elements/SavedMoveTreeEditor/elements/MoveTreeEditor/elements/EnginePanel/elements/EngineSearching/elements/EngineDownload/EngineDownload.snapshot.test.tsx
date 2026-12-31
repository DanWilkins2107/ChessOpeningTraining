import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { EngineDownload } from './EngineDownload';

it('matches snapshot', () => {
  const { container } = render(<EngineDownload percent={65} />);
  expect(container).toMatchSnapshot();
});
