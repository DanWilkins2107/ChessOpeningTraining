import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { expect, it } from 'vitest';
import { withLoadedSettings } from '../../../../tests-shared/withLoadedSettings';
import { MOVE_TREES_ROUTE_PATH } from '../../../move-trees/router.constants';
import { NothingToTest } from './NothingToTest';

it('takes the player to their move trees to add moves', () => {
  render(
    withLoadedSettings(
      <MemoryRouter initialEntries={['/daily-test']}>
        <Routes>
          <Route path="/daily-test" element={<NothingToTest />} />
          <Route path={MOVE_TREES_ROUTE_PATH} element={<h1>Move trees</h1>} />
        </Routes>
      </MemoryRouter>,
    ),
  );
  expect(screen.getByText('No lines yet')).toBeInTheDocument();
  fireEvent.click(
    screen.getByRole('button', { name: 'Go to your move trees' }),
  );
  expect(
    screen.getByRole('heading', { name: 'Move trees' }),
  ).toBeInTheDocument();
});
