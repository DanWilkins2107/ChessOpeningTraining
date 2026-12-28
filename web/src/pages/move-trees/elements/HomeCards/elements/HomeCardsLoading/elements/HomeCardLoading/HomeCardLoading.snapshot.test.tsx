import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HomeCardLoading } from './HomeCardLoading';

describe('HomeCardLoading', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <HomeCardLoading tone="accent" heading="Train" />,
    );
    expect(container).toMatchSnapshot();
  });
});
