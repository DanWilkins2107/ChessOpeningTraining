import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ResultBar } from './ResultBar';

describe('ResultBar', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <ResultBar move={{ san: 'e4', white: 50, draws: 5, black: 45 }} />,
    );
    expect(container).toMatchSnapshot();
  });
});
