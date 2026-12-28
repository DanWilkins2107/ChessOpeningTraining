import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { setReducedMotion } from '../../../../../../tests-shared/setReducedMotion';
import { CardPile } from './CardPile';

beforeEach(() => setReducedMotion(true));

describe('CardPile', () => {
  it('matches snapshot', () => {
    const { container } = render(<CardPile />);
    expect(container).toMatchSnapshot();
  });
});
