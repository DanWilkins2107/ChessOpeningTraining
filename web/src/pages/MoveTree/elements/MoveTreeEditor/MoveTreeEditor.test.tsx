import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { expect, it } from 'vitest';
import { MoveTreeEditor } from './MoveTreeEditor';

const renderEditor = async () => {
  render(<MoveTreeEditor name="Italian" side="white" />);
  await screen.findByRole('grid', { name: 'Chess board' });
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

const switchOnEngine = () => {
  fireEvent.click(screen.getByRole('tab', { name: 'Engine' }));
  fireEvent.click(screen.getByRole('switch', { name: 'Engine' }));
};

const evalMeter = () => screen.queryByRole('meter', { name: 'Evaluation' });

const arrowPlacement = () =>
  document.querySelector('.move-arrow path')?.getAttribute('transform');

it('keeps the board clear until the engine is switched on', async () => {
  await renderEditor();
  expect(evalMeter()).not.toBeInTheDocument();
  expect(arrowPlacement()).toBeUndefined();

  switchOnEngine();
  expect(evalMeter()).toBeInTheDocument();
  expect(arrowPlacement()).toBeDefined();
});

it('points the arrow at the best line, or the line hovered', async () => {
  // Given the engine on, with the arrow on its best line
  await renderEditor();
  switchOnEngine();
  const best = arrowPlacement();
  const lines = screen.getByRole('list', { name: 'Best lines' });

  // When the second line is hovered
  fireEvent.mouseEnter(within(lines).getAllByRole('listitem')[1]);

  // Then the arrow moves to it, and back once the mouse leaves
  expect(arrowPlacement()).not.toBe(best);
  fireEvent.mouseLeave(lines);
  expect(arrowPlacement()).toBe(best);
});

it('forgets the line hovered when the engine is switched off', async () => {
  // Given the second line hovered
  await renderEditor();
  switchOnEngine();
  const best = arrowPlacement();
  const lines = screen.getByRole('list', { name: 'Best lines' });
  fireEvent.mouseEnter(within(lines).getAllByRole('listitem')[1]);

  // When the engine is switched off and on without moving the mouse
  const engineSwitch = screen.getByRole('switch', { name: 'Engine' });
  fireEvent.click(engineSwitch);
  fireEvent.click(engineSwitch);

  // Then the arrow is back on the best line
  expect(arrowPlacement()).toBe(best);
});

it('still steps through the moves after an engine setting is chosen', async () => {
  // Given 1. e4, with a setting just chosen and still focused
  await renderEditor();
  await play('e2', 'e4');
  switchOnEngine();
  fireEvent.click(screen.getByRole('button', { name: 'Engine settings' }));
  const fiveLines = screen.getByRole('button', { name: '5' });
  fiveLines.focus();
  fireEvent.click(fiveLines);

  // When the left arrow is pressed on it
  fireEvent.keyDown(fiveLines, { key: 'ArrowLeft' });

  // Then the board is back at the start
  expect(editorSquare('e4')).toHaveAccessibleName('e4');
});

it('drops the arrow but keeps the bar when the game is over', async () => {
  // Given the engine on
  await renderEditor();
  switchOnEngine();

  // When fool's mate is played
  await play('f2', 'f3');
  await play('e7', 'e5');
  await play('g2', 'g4');
  await play('d8', 'h4');

  // Then there is no move to point at
  expect(arrowPlacement()).toBeUndefined();
  expect(evalMeter()).toBeInTheDocument();
  expect(screen.getByRole('tabpanel')).toHaveTextContent('the game is over');
});
