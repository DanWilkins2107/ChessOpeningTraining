import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { withQueryClient } from '../../tests-shared/withQueryClient';
import { TrainSession } from './page';

describe('TrainSession', () => {
  it('matches snapshot', () => {
    const { container } = render(
      withQueryClient(
        <MemoryRouter>
          <TrainSession />
        </MemoryRouter>,
      ),
    );
    expect(container).toMatchSnapshot();
  });
});
