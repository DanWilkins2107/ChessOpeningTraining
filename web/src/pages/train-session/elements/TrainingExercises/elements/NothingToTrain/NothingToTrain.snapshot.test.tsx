import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { NothingToTrain } from './NothingToTrain';
import { withLoadedSettings } from '../../../../../../tests-shared/withLoadedSettings';

describe('NothingToTrain', () => {
  it('matches snapshot with no move trees', () => {
    const { container } = render(
      withLoadedSettings(<NothingToTrain hasMoveTrees={false} />),
      {
        wrapper: MemoryRouter,
      },
    );
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot with no moves in any move tree', () => {
    const { container } = render(
      withLoadedSettings(<NothingToTrain hasMoveTrees />),
      {
        wrapper: MemoryRouter,
      },
    );
    expect(container).toMatchSnapshot();
  });
});
