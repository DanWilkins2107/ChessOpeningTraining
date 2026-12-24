import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Skeleton } from './Skeleton';

describe('Skeleton', () => {
  it('matches snapshot', () => {
    const { container } = render(<Skeleton className="line" />);
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot on a coloured card', () => {
    const { container } = render(<Skeleton tone="onColour" className="line" />);
    expect(container).toMatchSnapshot();
  });
});
