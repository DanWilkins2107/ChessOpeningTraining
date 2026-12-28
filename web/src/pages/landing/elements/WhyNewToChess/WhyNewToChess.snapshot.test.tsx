import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { setReducedMotion } from '../../../../tests-shared/setReducedMotion';
import { WhyNewToChess } from './WhyNewToChess';

beforeEach(() => setReducedMotion(true));

describe('WhyNewToChess', () => {
  it('matches snapshot', () => {
    const { container } = render(<WhyNewToChess />);
    expect(container).toMatchSnapshot();
  });
});
