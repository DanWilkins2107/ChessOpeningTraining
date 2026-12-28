import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { OPENINGS } from '../../../../shared/readyMadeMoveTrees/readyMadeMoveTrees.constants';
import { Done } from './Done';

describe('Done', () => {
  it('matches snapshot', () => {
    const { container } = render(<Done tree={OPENINGS[0]} />, {
      wrapper: MemoryRouter,
    });
    expect(container).toMatchSnapshot();
  });
});
