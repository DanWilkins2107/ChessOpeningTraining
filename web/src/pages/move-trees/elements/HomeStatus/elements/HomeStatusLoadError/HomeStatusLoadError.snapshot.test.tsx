import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HomeStatusLoadError } from './HomeStatusLoadError';

describe('HomeStatusLoadError', () => {
  it('matches snapshot', () => {
    const { container } = render(<HomeStatusLoadError />);
    expect(container).toMatchSnapshot();
  });
});
