import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { setReducedMotion } from '../../../../../../tests-shared/setReducedMotion';
import { PatternsDemo } from './PatternsDemo';

beforeEach(() => setReducedMotion(true));

describe('PatternsDemo', () => {
  it('matches snapshot', () => {
    const { container } = render(<PatternsDemo />);
    expect(container).toMatchSnapshot();
  });
});
