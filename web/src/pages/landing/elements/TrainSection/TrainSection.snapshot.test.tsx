import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainSection } from './TrainSection';

describe('TrainSection', () => {
  it('matches snapshot', () => {
    const { container } = render(<TrainSection />);
    expect(container).toMatchSnapshot();
  });
});
