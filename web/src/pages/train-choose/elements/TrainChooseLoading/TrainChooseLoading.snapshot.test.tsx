import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainChooseLoading } from './TrainChooseLoading';

describe('TrainChooseLoading', () => {
  it('matches snapshot', () => {
    const { container } = render(<TrainChooseLoading />);
    expect(container).toMatchSnapshot();
  });
});
