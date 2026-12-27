import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { NothingToTrain } from './NothingToTrain';

describe('NothingToTrain', () => {
  it('matches snapshot with no move trees', () => {
    const { container } = render(<NothingToTrain hasMoveTrees={false} />, {
      wrapper: MemoryRouter,
    });
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot with no moves in any move tree', () => {
    const { container } = render(<NothingToTrain hasMoveTrees />, {
      wrapper: MemoryRouter,
    });
    expect(container).toMatchSnapshot();
  });
});
