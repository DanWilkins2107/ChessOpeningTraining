import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StartPositionPicker } from './StartPositionPicker';

describe('StartPositionPicker', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <StartPositionPicker
        option="fen"
        fen="8/8"
        fenError="Please enter a valid FEN."
        onOptionChange={() => {}}
        onFenChange={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
