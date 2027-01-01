import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainingSwitch } from './TrainingSwitch';

describe('TrainingSwitch', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <TrainingSwitch label="Train your moves" checked onChange={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
