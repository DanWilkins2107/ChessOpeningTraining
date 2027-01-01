import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { setReducedMotion } from '../../../../tests-shared/setReducedMotion';
import { Why800To1500 } from './Why800To1500';

beforeEach(() => setReducedMotion(true));

describe('Why800To1500', () => {
  it('matches snapshot', () => {
    const { container } = render(<Why800To1500 />);
    expect(container).toMatchSnapshot();
  });
});
