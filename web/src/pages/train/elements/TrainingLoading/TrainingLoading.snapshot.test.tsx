import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainingLoading } from './TrainingLoading';

describe('TrainingLoading', () => {
  it('matches snapshot', () => {
    const { container } = render(<TrainingLoading />);
    expect(container).toMatchSnapshot();
  });
});
