import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { useFocusOnDelete } from './useFocusOnDelete';

function List({ folders }: { folders: string[] }) {
  const heading = useFocusOnDelete(folders.length);
  return (
    <>
      <h2 ref={heading} tabIndex={-1}>
        Repertoire
      </h2>
      {folders.map((folder) => (
        <button key={folder}>{folder}</button>
      ))}
    </>
  );
}

it.each([
  { focused: 'London', then: 'Repertoire', why: 'the deleted folder had it' },
  { focused: 'Slav', then: 'Slav', why: 'the user has moved on' },
])('leaves focus on $then when $why', ({ focused, then }) => {
  // Given two folders, one focused
  const { rerender } = render(<List folders={['London', 'Slav']} />);
  screen.getByText(focused).focus();

  // When London is deleted
  rerender(<List folders={['Slav']} />);

  // Then the focus is where expected
  expect(screen.getByText(then)).toHaveFocus();
});

it('takes no focus on loading, or when a folder is added', () => {
  // Given a loaded list
  const { rerender } = render(<List folders={['London']} />);
  expect(document.body).toHaveFocus();

  // When a folder is added
  rerender(<List folders={['London', 'Slav']} />);

  // Then nothing takes the focus
  expect(document.body).toHaveFocus();
});
