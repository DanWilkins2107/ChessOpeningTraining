import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { HomeStatusLoading } from './HomeStatusLoading';

describe('HomeStatusLoading', () => {
  it('matches snapshot', () => {
    const { container } = render(<HomeStatusLoading />);
    expect(container).toMatchSnapshot();
  });
});
