import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrainingModes } from './TrainingModes';

describe('TrainingModes', () => {
  it('matches snapshot with a note on the open mode', () => {
    const { container } = render(
      <TrainingModes openIndex={1} note="A note" onOpen={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
