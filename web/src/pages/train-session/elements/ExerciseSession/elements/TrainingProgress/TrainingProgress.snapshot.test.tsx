import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainingProgress } from './TrainingProgress';

describe('TrainingProgress', () => {
  it('matches snapshot', () => {
    const { container } = render(<TrainingProgress trained={1} />);
    expect(container).toMatchSnapshot();
  });
});
