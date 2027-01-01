import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { setReducedMotion } from '../../../../tests-shared/setReducedMotion';
import { Why1500Plus } from './Why1500Plus';

beforeEach(() => setReducedMotion(true));

describe('Why1500Plus', () => {
  it('matches snapshot', () => {
    const { container } = render(<Why1500Plus />);
    expect(container).toMatchSnapshot();
  });
});
