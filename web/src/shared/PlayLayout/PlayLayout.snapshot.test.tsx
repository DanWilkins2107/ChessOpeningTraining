import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PlayLayout } from './PlayLayout';

describe('PlayLayout', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <PlayLayout progress="Progress" board="Board" prompt="Prompt" />,
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot without progress', () => {
    const { container } = render(<PlayLayout board="Board" prompt="Prompt" />);
    expect(container).toMatchSnapshot();
  });
});
