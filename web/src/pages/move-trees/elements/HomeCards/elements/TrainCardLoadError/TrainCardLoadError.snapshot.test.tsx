import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainCardLoadError } from './TrainCardLoadError';

describe('TrainCardLoadError', () => {
  it('matches snapshot', () => {
    const { container } = render(<TrainCardLoadError />);
    expect(container).toMatchSnapshot();
  });
});
