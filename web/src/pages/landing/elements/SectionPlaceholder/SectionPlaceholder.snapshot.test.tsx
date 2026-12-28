import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RATING_LEVELS } from '../../router.constants';
import { SectionPlaceholder } from './SectionPlaceholder';

describe('SectionPlaceholder', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <SectionPlaceholder
        section="Rest of the page"
        level={RATING_LEVELS[0]}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
