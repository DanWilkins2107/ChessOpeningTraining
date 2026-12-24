import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode';
import { move } from '../../../../../../../../tests-shared/moveNode';
import { AUTOSAVE_DELAY_MS } from './elements/useAutosave/useAutosave.constants';
import { MoveTreeEditor } from './MoveTreeEditor';

afterEach(() => {
  vi.useRealTimers();
});

const renderEditor = async (
  moves: MoveNode[] = [],
  save = vi.fn<(moves: MoveNode[]) => Promise<void>>(() => Promise.resolve()),
) => {
  render(
    <MoveTreeEditor name="Italian" side="white" moves={moves} save={save} />,
  );
  await screen.findByRole('grid', { name: 'Chess board' });
  return save;
};

const editorSquare = (name: string) =>
  screen.getByRole('gridcell', { name: new RegExp(`^${name}`) });

const play = async (from: string, to: string) => {
  await act(async () => {
    fireEvent.click(editorSquare(from));
  });
  await act(async () => {
    fireEvent.click(editorSquare(to));
  });
};

const moveButtons = () =>
  within(screen.getByRole('tabpanel')).queryAllByRole('button', {
    name: /^\d+\./,
  });

const listedMoves = () => moveButtons().map((button) => button.textContent);

const currentMove = () =>
  moveButtons().find((button) => button.getAttribute('aria-current') === 'true')
    ?.textContent;

const nav = (name: string) => screen.getByRole('button', { name });

it('titles the board with the move tree name', async () => {
  await renderEditor();

  expect(
    screen.getByRole('heading', { level: 1, name: 'Italian' }),
  ).toBeInTheDocument();
});

it('shows the empty state until a move is played', async () => {
  await renderEditor();

  expect(screen.getByRole('tabpanel')).toHaveTextContent('No moves yet');
  expect(nav('Back')).toBeDisabled();
  expect(nav('Forward')).toBeDisabled();
});

it('starts from the saved moves, at the start position', async () => {
  await renderEditor([move('e4', move('e5'), move('c5'))]);

  expect(listedMoves()).toEqual(['e4', 'e5', 'c5']);
  expect(currentMove()).toBeUndefined();
  expect(editorSquare('e2')).toHaveAccessibleName('e2, white pawn');
});

it('saves the moves a second after a move is played', async () => {
  // Given the saved 1. e4
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const save = await renderEditor([move('e4')]);
  fireEvent.click(nav('Forward'));

  // When e5 is played
  await play('e7', 'e5');

  // Then the moves are saved, with e5, once a second has passed
  expect(save).not.toHaveBeenCalled();
  await act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS));
  expect(save.mock.calls).toEqual([[[move('e4', move('e5'))]]]);
});

it('saves the moves, comments included, a second after they are reordered', async () => {
  // Given the saved 1. e4 and a commented 1. d4, with d4 on the board
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const d4 = { ...move('d4'), comment: 'Solid' };
  const save = await renderEditor([move('e4'), d4]);
  fireEvent.click(moveButtons()[1]);
  fireEvent.click(nav('Editing tools'));

  // When d4 is made the main line
  fireEvent.click(nav('Make main line'));
  await act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS));

  // Then the new order is saved
  expect(save.mock.calls).toEqual([[[d4, move('e4')]]]);
});

it("doesn't save when only stepping through the moves", async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const save = await renderEditor([move('e4', move('e5'))]);

  fireEvent.click(nav('To end'));
  fireEvent.click(nav('Back'));
  await act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS * 5));

  expect(save).not.toHaveBeenCalled();
});

it('shows the editing tools above the moves once a move is played', async () => {
  // Given an empty tree, with no editing tools
  await renderEditor();
  expect(
    screen.queryByRole('region', { name: 'Editing tools' }),
  ).not.toBeInTheDocument();

  // When a move is played
  await play('e2', 'e4');

  // Then the tools come before it on the Moves tab
  const tools = within(screen.getByRole('tabpanel')).getByRole('region', {
    name: 'Editing tools',
  });
  expect(tools.compareDocumentPosition(moveButtons()[0])).toBe(
    Node.DOCUMENT_POSITION_FOLLOWING,
  );
});

it('plays moves into the tree and lists them', async () => {
  await renderEditor();

  await play('e2', 'e4');
  await play('e7', 'e5');

  expect(listedMoves()).toEqual(['e4', 'e5']);
  expect(currentMove()).toBe('e5');
  expect(editorSquare('e5')).toHaveAccessibleName('e5, black pawn');
});

it('goes back and forward along the line', async () => {
  // Given 1. e4 e5
  await renderEditor();
  await play('e2', 'e4');
  await play('e7', 'e5');

  // When stepping back
  fireEvent.click(nav('Back'));

  // Then the board and the list are on e4, with e5 still in the tree
  expect(currentMove()).toBe('e4');
  expect(editorSquare('e5')).toHaveAccessibleName('e5');

  // And forward returns to e5
  fireEvent.click(nav('Forward'));
  expect(currentMove()).toBe('e5');
});

it('goes to the start and to the end', async () => {
  await renderEditor();
  await play('e2', 'e4');
  await play('e7', 'e5');

  fireEvent.click(nav('To start'));
  expect(currentMove()).toBeUndefined();
  expect(editorSquare('e4')).toHaveAccessibleName('e4');

  fireEvent.click(nav('To end'));
  expect(currentMove()).toBe('e5');
});

it('branches a sideline when another move is played after going back', async () => {
  // Given 1. e4 e5, stepped back to 1. e4
  await renderEditor();
  await play('e2', 'e4');
  await play('e7', 'e5');
  fireEvent.click(nav('Back'));

  // When c5 is played
  await play('c7', 'c5');

  // Then c5 is listed as a sideline, and is the current move
  expect(listedMoves()).toEqual(['e4', 'e5', 'c5']);
  expect(currentMove()).toBe('c5');
});

it('jumps to a move clicked in the list', async () => {
  await renderEditor();
  await play('e2', 'e4');
  await play('e7', 'e5');

  fireEvent.click(
    within(screen.getByRole('tabpanel')).getByRole('button', { name: '1. e4' }),
  );

  expect(currentMove()).toBe('e4');
});

it('steps through the moves with the arrow keys from the Engine tab', async () => {
  // Given 1. e4, on the Engine tab
  await renderEditor();
  await play('e2', 'e4');
  fireEvent.click(screen.getByRole('tab', { name: 'Engine' }));

  // When ← is pressed
  fireEvent.keyDown(document.body, { key: 'ArrowLeft' });

  // Then the board is back at the start, and the tab is unchanged
  expect(editorSquare('e4')).toHaveAccessibleName('e4');
  expect(screen.getByRole('tab', { name: 'Engine' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
});

it('leaves the moves alone when the arrow keys switch tabs', async () => {
  // Given 1. e4, with the tab list focused
  await renderEditor();
  await play('e2', 'e4');
  const movesTab = screen.getByRole('tab', { name: 'Moves' });

  // When → is pressed on it
  fireEvent.keyDown(movesTab, { key: 'ArrowRight' });

  // Then the tab changes but the board stays on e4
  expect(screen.getByRole('tab', { name: 'Engine' })).toHaveAttribute(
    'aria-selected',
    'true',
  );
  expect(editorSquare('e4')).toHaveAccessibleName('e4, white pawn');
});

it('plays a book move onto the board and into the tree', async () => {
  // Given 1. e4, on the Book tab
  await renderEditor();
  await play('e2', 'e4');
  fireEvent.click(screen.getByRole('tab', { name: 'Book' }));

  // When the book's e5 is clicked
  fireEvent.click(screen.getByRole('button', { name: 'Play e5' }));

  // Then it is on the board, the book shows the replies, and the tree lists it
  expect(editorSquare('e5')).toHaveAccessibleName('e5, black pawn');
  expect(screen.getByRole('button', { name: 'Play Nf3' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab', { name: 'Moves' }));
  expect(listedMoves()).toEqual(['e4', 'e5']);
});

it('keeps focus in the Book tab after a book move is played', async () => {
  // Given the Book tab, with the e4 button focused
  await renderEditor();
  fireEvent.click(screen.getByRole('tab', { name: 'Book' }));
  const button = screen.getByRole('button', { name: 'Play e4' });
  button.focus();

  // When it is pressed
  fireEvent.click(button);

  // Then the button is gone, and the tab's panel has the focus
  expect(button).not.toBeInTheDocument();
  expect(screen.getByRole('tabpanel', { name: 'Book' })).toHaveFocus();
});

it('promotes a sideline above the move before it', async () => {
  // Given 1. e4 e5, with c5 and then c6 as sidelines, on c6
  await renderEditor();
  await play('e2', 'e4');
  await play('e7', 'e5');
  fireEvent.click(nav('Back'));
  await play('c7', 'c5');
  fireEvent.click(nav('Back'));
  await play('c7', 'c6');
  fireEvent.click(nav('Editing tools'));

  // When it is promoted
  fireEvent.click(nav('Promote'));

  // Then it passes c5 only, and is still the current move
  expect(listedMoves()).toEqual(['e4', 'e5', 'c6', 'c5']);
  expect(currentMove()).toBe('c6');
});

it('makes a line the main line from a move deep in a sideline', async () => {
  // Given 1. e4 e5 with the sideline 1... c5 2. Nf3, on Nf3
  await renderEditor();
  await play('e2', 'e4');
  await play('e7', 'e5');
  fireEvent.click(nav('Back'));
  await play('c7', 'c5');
  await play('g1', 'f3');
  fireEvent.click(nav('Editing tools'));
  expect(nav('Promote')).toBeDisabled();

  // When it is made the main line
  fireEvent.click(nav('Make main line'));

  // Then e5 is the sideline, Nf3 is still current and there is no more to do
  expect(listedMoves()).toEqual(['e4', 'c5', 'e5', 'Nf3']);
  expect(currentMove()).toBe('Nf3');
  expect(nav('Make main line')).toBeDisabled();
});
