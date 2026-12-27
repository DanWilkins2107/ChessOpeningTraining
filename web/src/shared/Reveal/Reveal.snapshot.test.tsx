import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Reveal } from './Reveal';

describe('Reveal', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <Reveal open>
        <p>Inside</p>
      </Reveal>,
    );
    expect(container).toMatchSnapshot();
  });
});
