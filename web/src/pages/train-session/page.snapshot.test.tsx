import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainSession } from './page';

describe('TrainSession', () => {
  it('matches snapshot', () => {
    const { container } = render(<TrainSession />);
    expect(container).toMatchSnapshot();
  });
});
