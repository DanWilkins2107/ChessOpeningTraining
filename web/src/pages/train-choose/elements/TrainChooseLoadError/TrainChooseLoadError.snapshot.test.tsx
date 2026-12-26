import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainChooseLoadError } from './TrainChooseLoadError';

describe('TrainChooseLoadError', () => {
  it('matches snapshot', () => {
    const { container } = render(<TrainChooseLoadError />);
    expect(container).toMatchSnapshot();
  });
});
