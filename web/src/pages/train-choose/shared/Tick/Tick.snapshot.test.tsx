import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tick } from './Tick';

describe('Tick', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <Tick label="All of London" checked onChange={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
