import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HomeCardsLoading } from './HomeCardsLoading';

describe('HomeCardsLoading', () => {
  it('matches snapshot', () => {
    const { container } = render(<HomeCardsLoading />);
    expect(container).toMatchSnapshot();
  });
});
