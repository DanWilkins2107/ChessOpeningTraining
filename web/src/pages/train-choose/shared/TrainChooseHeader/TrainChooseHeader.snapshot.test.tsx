import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainChooseHeader } from './TrainChooseHeader';

describe('TrainChooseHeader', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <TrainChooseHeader>Actions</TrainChooseHeader>,
    );
    expect(container).toMatchSnapshot();
  });
});
