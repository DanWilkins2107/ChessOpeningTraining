import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { OPENINGS } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { Build } from './Build';

describe('Build', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <Build tree={OPENINGS[0]} onNext={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
