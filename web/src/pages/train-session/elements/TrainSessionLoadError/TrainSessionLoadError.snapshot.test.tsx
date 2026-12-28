import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainSessionLoadError } from './TrainSessionLoadError';

describe('TrainSessionLoadError', () => {
  it('matches snapshot', () => {
    const { container } = render(<TrainSessionLoadError />);
    expect(container).toMatchSnapshot();
  });
});
