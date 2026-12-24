import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { EmptyFolder } from './EmptyFolder';

it('says the folder has no move trees yet', () => {
  // Given an expanded folder with nothing in it
  // When its placeholder renders
  render(
    <ul>
      <EmptyFolder folderId="a4f1" />
    </ul>,
  );

  // Then it is a list item saying so
  expect(screen.getByRole('listitem')).toHaveTextContent('No move trees yet');
});
