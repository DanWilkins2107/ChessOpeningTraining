import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { TreeList } from './TreeList';

it('lists its rows', () => {
  // Given a list holding one row
  // When it renders
  render(
    <TreeList>
      <li>Najdorf</li>
    </TreeList>,
  );

  // Then the row is in the list
  expect(screen.getByRole('list')).toContainElement(
    screen.getByRole('listitem'),
  );
  expect(screen.getByRole('listitem')).toHaveTextContent('Najdorf');
});
