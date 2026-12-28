import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainSessionLoading } from './TrainSessionLoading';

describe('TrainSessionLoading', () => {
  it('matches snapshot', () => {
    const { container } = render(<TrainSessionLoading />);
    expect(container).toMatchSnapshot();
  });
});
