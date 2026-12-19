import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainCardLoading } from './TrainCardLoading';

describe('TrainCardLoading', () => {
  it('matches snapshot', () => {
    const { container } = render(<TrainCardLoading />);
    expect(container).toMatchSnapshot();
  });
});
