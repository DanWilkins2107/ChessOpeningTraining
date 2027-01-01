import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { setReducedMotion } from '../../../../tests-shared/setReducedMotion';
import { WhyUnder800 } from './WhyUnder800';

beforeEach(() => setReducedMotion(true));

describe('WhyUnder800', () => {
  it('matches snapshot', () => {
    const { container } = render(<WhyUnder800 />);
    expect(container).toMatchSnapshot();
  });
});
