import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { OPENINGS } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { Build } from './Build';

describe('Build', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <Build level="under_800" tree={OPENINGS[0]} onNext={() => {}} />,
      { wrapper: MemoryRouter },
    );
    expect(container).toMatchSnapshot();
  });
});
