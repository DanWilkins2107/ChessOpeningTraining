import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MovesSoFar } from './MovesSoFar';

describe('MovesSoFar', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MovesSoFar moves={['e4', 'e5', 'Nf3', 'Nc6']} asking />,
    );
    expect(container).toMatchSnapshot();
  });
});
