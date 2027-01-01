import { render } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { setReducedMotion } from '../../../../tests-shared/setReducedMotion';
import { pattern } from '../pattern/pattern';
import { WhySection } from './WhySection';

beforeEach(() => setReducedMotion(true));

describe('WhySection', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <WhySection
        patterns={[
          pattern(
            'Learn Openings',
            'Take the centre.',
            'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
            'e4',
            'e4',
            ['d5'],
          ),
        ]}
      >
        <p>Text for this level.</p>
      </WhySection>,
    );
    expect(container).toMatchSnapshot();
  });
});
