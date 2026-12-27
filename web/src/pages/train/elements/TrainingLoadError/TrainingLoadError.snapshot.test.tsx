import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainingLoadError } from './TrainingLoadError';

describe('TrainingLoadError', () => {
  it('matches snapshot', () => {
    const { container } = render(<TrainingLoadError />);
    expect(container).toMatchSnapshot();
  });
});
