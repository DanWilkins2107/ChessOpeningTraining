import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { OPENINGS } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { Train } from './Train';

describe('Train', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <Train tree={OPENINGS[0]} onNext={() => {}} />,
    );
    expect(container).toMatchSnapshot();
  });
});
