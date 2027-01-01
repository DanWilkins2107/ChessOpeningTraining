import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { setReducedMotion } from '../../../../../../tests-shared/setReducedMotion';
import { NEW_TO_CHESS_PATTERNS } from '../../../../elements/WhyNewToChess/elements/patterns/patterns.constants';
import { PatternsDemo } from './PatternsDemo';

beforeEach(() => setReducedMotion(true));

describe('PatternsDemo', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <PatternsDemo patterns={NEW_TO_CHESS_PATTERNS} />,
    );
    expect(container).toMatchSnapshot();
  });
});
