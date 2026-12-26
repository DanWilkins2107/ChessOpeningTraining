import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EngineNotice } from './EngineNotice';

describe('EngineNotice', () => {
  it.each([true, false])('matches snapshot when failed is %s', (failed) => {
    const { container } = render(<EngineNotice failed={failed} />);
    expect(container).toMatchSnapshot();
  });
});
