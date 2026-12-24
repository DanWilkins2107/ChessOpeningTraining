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

const listedMoves = () =>
  within(screen.getByRole('tabpanel'))
    .queryAllByRole('button')
    .map((button) => button.textContent);

const currentMove = () =>
  within(screen.getByRole('tabpanel'))
    .queryAllByRole('button')
    .find((button) => button.getAttribute('aria-current') === 'true')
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

it("doesn't save when only stepping through the moves", async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const save = await renderEditor([move('e4', move('e5'))]);

  fireEvent.click(nav('To end'));
  fireEvent.click(nav('Back'));
  await act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS * 5));

  expect(save).not.toHaveBeenCalled();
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
