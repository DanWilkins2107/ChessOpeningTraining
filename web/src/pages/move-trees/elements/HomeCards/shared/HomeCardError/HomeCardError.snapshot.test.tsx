import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HomeCardError } from './HomeCardError';

describe('HomeCardError', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <HomeCardError
        tone="ink"
        heading="Daily test"
        message="Couldn't load today's test"
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
