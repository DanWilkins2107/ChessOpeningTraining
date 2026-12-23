import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HomeCardFrame } from './HomeCardFrame';

describe('HomeCardFrame', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <HomeCardFrame
        tone="ink"
        heading="Daily test"
        isStatic
        watermark={<span>mark</span>}
      >
        <p>Body</p>
      </HomeCardFrame>,
    );
    expect(container).toMatchSnapshot();
  });
});
