import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { RowMenu } from './RowMenu';

const rename = { label: 'Rename', icon: 'x', onClick: () => {} };

const menuButton = () =>
  screen.getByRole('button', { name: 'More actions for London' });

// jsdom never opens a popover, so nothing fires this for us, and its buttons
// count as hidden, so they're found by text.
const toggleTo = (newState: string) =>
  fireEvent(
    document.querySelector('[popover]')!,
    Object.assign(new Event('toggle'), { newState }),
  );

it('holds its items only while open', () => {
  // Given an open menu
  render(<RowMenu name="London" actions={[rename]} />);
  fireEvent.click(menuButton());
  toggleTo('open');
  expect(screen.getByText('Rename')).toBeInTheDocument();

  // When it closes
  toggleTo('closed');

  // Then its items go
  expect(screen.queryByText('Rename')).not.toBeInTheDocument();
});

it('takes the focus back each time something else closes', () => {
  // Given a menu focused after a rename closed
  const menu = (lastClosed: string) => (
    <RowMenu name="London" lastClosed={lastClosed} actions={[rename]} />
  );
  const { rerender } = render(menu('edit'));
  expect(menuButton()).toHaveFocus();

  // When a New folder row then closes, dropping the focus
  menuButton().blur();
  rerender(menu('folder'));

  // Then the menu is focused again
  expect(menuButton()).toHaveFocus();
});
