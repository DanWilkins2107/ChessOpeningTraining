import { PostgrestError } from '@supabase/supabase-js';
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode';
import { MAX_MOVES_BYTES } from '../../../../../../../../shared/movesCaps/movesCaps.constants';
import type { ProfileSettingValues } from '../../../../../../../../shared/profileSettingsQuery/profileSettingsQuery.constants';
import { move } from '../../../../../../../../tests-shared/moveNode';
import { withLoadedSettings } from '../../../../../../../../tests-shared/withLoadedSettings';
import { BLACK_MOVE_4_FEN } from '../../../../../../../../tests-shared/startPosition';
import { fakeStockfish } from '../../../../../../tests-shared/fakeStockfish';
import {
  bookReply,
  stubLichessBook,
} from '../../../../../../tests-shared/lichessBook';
import { withDataRouter } from '../../../../../../tests-shared/withDataRouter';
import type { SavedMoves } from '../../shared/SavedMoves/SavedMoves';
import {
  CHECK_VIOLATION,
  CONFLICT,
} from '../../../../../../../../shared/postgresErrorCodes/postgresErrorCodes.constants';
import {
  AUTOSAVE_DELAY_MS,
  FIRST_RETRY_DELAY_MS,
  MAX_FAILURES,
} from './elements/useEditorState/elements/useAutosave/useAutosave.constants';
import type { NewTreeState } from './shared/NewTreeState/NewTreeState';
import { MoveTreeEditor } from './MoveTreeEditor';

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
  localStorage.clear();
});

const BOOK: Record<string, ReturnType<typeof bookReply>> = {
  'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR': bookReply(['e4', 2, 1, 1]),
  'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR': bookReply(['e5', 2, 1, 1]),
  'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR': bookReply([
    'Nf3',
    2,
    1,
    1,
  ]),
};

const stubEditorBook = () => stubLichessBook((board) => BOOK[board]!);

const renderEditor = async (
  moves: MoveNode[] = [],
  startFen: string | null = null,
  state?: NewTreeState,
  settings?: ProfileSettingValues,
) => {
  const save = vi.fn(async ({ version }: SavedMoves) => version + 1);
  const { router, element } = withDataRouter(
    <MoveTreeEditor
      id="e5f6"
      moveTree={{
        name: 'Italian',
        side: 'white',
        start_fen: startFen,
        folder_id: null,
      }}
      saved={{ moves, version: 0 }}
      save={save}
      fetchVersion={async () => 8}
      refetch={() => Promise.resolve()}
    />,
    state,
  );
  render(withLoadedSettings(element, settings));
  await screen.findByRole('grid', { name: 'Chess board' });
  return { save, router };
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

const press = (name: string) =>
  act(async () => {
    fireEvent.click(nav(name));
  });

it('opens a new tree at its last move', async () => {
  await renderEditor([move('e4', move('e5'))], null, { openAtLastMove: true });
  expect(currentMove()).toBe(moveButtons()[1]!.textContent);
  expect(editorSquare('e5')).toHaveAccessibleName(/black pawn/);
});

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

const engineSwitch = () => screen.getByRole('switch', { name: 'Engine' });

const pressEngineSwitch = () =>
  act(async () => {
    fireEvent.click(engineSwitch());
  });

const openEngineTab = () =>
  fireEvent.click(screen.getByRole('tab', { name: 'Engine' }));

const sayLines = (worker: ReturnType<typeof fakeStockfish>[number]) =>
  act(async () =>
    worker.say(
      ...['e2e4', 'd2d4', 'g1f3'].map(
        (move, index) =>
          `info depth 8 seldepth 9 multipv ${index + 1} score cp 41 nodes 1 nps 1 pv ${move}`,
      ),
    ),
  );

it('keeps the engine off until it is switched on', async () => {
  const workers = fakeStockfish();
  await renderEditor();
  openEngineTab();
  expect(engineSwitch()).not.toBeChecked();
  expect(workers).toEqual([]);

  fireEvent.click(engineSwitch());
  await sayLines(workers[0]);

  expect(engineSwitch()).toBeChecked();
  expect(screen.getByRole('tabpanel')).toHaveTextContent('+0.41Depth 8/30');
});

it('shows the eval bar only while the engine is on', async () => {
  fakeStockfish();
  const evalBar = () => screen.queryByRole('meter', { name: 'Evaluation' });
  await renderEditor();
  openEngineTab();
  expect(evalBar()).not.toBeInTheDocument();

  fireEvent.click(engineSwitch());
  expect(evalBar()).toBeInTheDocument();

  fireEvent.click(engineSwitch());
  expect(evalBar()).not.toBeInTheDocument();
});

it('still steps through the moves after the engine is switched on', async () => {
  // Given 1. e4, with the switch just pressed and still focused
  fakeStockfish();
  await renderEditor();
  await play('e2', 'e4');
  openEngineTab();
  engineSwitch().focus();
  fireEvent.click(engineSwitch());

  // When the left arrow is pressed on it
  fireEvent.keyDown(engineSwitch(), { key: 'ArrowLeft' });

  // Then the board is back at the start
  expect(editorSquare('e4')).toHaveAccessibleName('e4');
});

it('still steps through the moves after an engine setting is chosen', async () => {
  // Given 1. e4, with a setting just chosen and still focused
  await renderEditor();
  await play('e2', 'e4');
  openEngineTab();
  fireEvent.click(screen.getByRole('button', { name: 'Engine settings' }));
  const fiveLines = screen.getByRole('button', { name: '5' });
  fiveLines.focus();
  fireEvent.click(fiveLines);
  expect(fiveLines).toHaveAttribute('aria-pressed', 'true');

  // When the left arrow is pressed on it
  fireEvent.keyDown(fiveLines, { key: 'ArrowLeft' });

  // Then the board is back at the start
  expect(editorSquare('e4')).toHaveAccessibleName('e4');
});

it('says so when the moves played end the game', async () => {
  // Given the engine on, with its arrows on the board
  await renderEditor();
  await switchOnEngine();
  expect(arrowPlacements()).toHaveLength(3);

  // When fool's mate is played
  await play('f2', 'f3');
  await play('e7', 'e5');
  await play('g2', 'g4');
  await play('d8', 'h4');

  // Then the engine has nothing to score or point at
  expect(arrowPlacements()).toEqual([]);
  expect(screen.getByRole('tabpanel')).toHaveTextContent('the game is over');
});

const switchOnEngine = async () => {
  const workers = fakeStockfish();
  openEngineTab();
  await pressEngineSwitch();
  await sayLines(workers[0]);
  return workers;
};

const bestLines = () => screen.getByRole('list', { name: 'Best lines' });

const hoverSecondLine = () =>
  act(async () => {
    fireEvent.mouseEnter(within(bestLines()).getAllByRole('listitem')[1]);
  });

const leaveLines = () =>
  act(async () => {
    fireEvent.mouseLeave(bestLines());
  });

const arrowPlacements = () =>
  [...document.querySelectorAll('.move-arrows path')].map((arrow) =>
    arrow.getAttribute('transform'),
  );

const hoveredPlacements = () =>
  [...document.querySelectorAll('.move-arrows-hovered')].map((arrow) =>
    arrow.getAttribute('transform'),
  );

it('shows no arrows until the engine is switched on', async () => {
  await renderEditor();
  expect(arrowPlacements()).toEqual([]);

  await switchOnEngine();

  expect(arrowPlacements()).toHaveLength(3);
});

it('highlights the arrow of the line hovered', async () => {
  // Given the engine on, with an arrow for each line
  await renderEditor();
  await switchOnEngine();
  const all = arrowPlacements();
  expect(hoveredPlacements()).toEqual([]);

  // When the second line is hovered
  await hoverSecondLine();

  // Then its arrow stands out from the rest until the mouse leaves
  expect(arrowPlacements()).toHaveLength(3);
  expect(hoveredPlacements()).toEqual([all[1]]);
  await leaveLines();
  expect(hoveredPlacements()).toEqual([]);
});

it('forgets the line hovered when the engine is switched off', async () => {
  // Given the second line hovered
  await renderEditor();
  const workers = await switchOnEngine();
  await hoverSecondLine();
  expect(hoveredPlacements()).toHaveLength(1);

  // When the engine is switched off and on without moving the mouse
  await pressEngineSwitch();
  expect(arrowPlacements()).toEqual([]);
  await pressEngineSwitch();
  await sayLines(workers[1]);

  // Then every line has its arrow again, none highlighted
  expect(arrowPlacements()).toHaveLength(3);
  expect(hoveredPlacements()).toEqual([]);
});

it('plays a book move onto the board and into the tree', async () => {
  // Given 1. e4, on the Book tab
  stubEditorBook();
  await renderEditor();
  await play('e2', 'e4');
  fireEvent.click(screen.getByRole('tab', { name: 'Book' }));

  // When the book's e5 is clicked
  fireEvent.click(await screen.findByRole('button', { name: 'Play e5' }));

  // Then it is on the board, the book shows the replies, and the tree lists it
  expect(editorSquare('e5')).toHaveAccessibleName('e5, black pawn');
  expect(
    await screen.findByRole('button', { name: 'Play Nf3' }),
  ).toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab', { name: 'Moves' }));
  expect(listedMoves()).toEqual(['e4', 'e5']);
});

it('asks for book moves only while the Book tab is open', async () => {
  // Given 1. e4 on the Moves tab, for longer than the pause before asking
  const book = stubEditorBook();
  await renderEditor();
  await play('e2', 'e4');
  await act(() => new Promise((resolve) => setTimeout(resolve, 400)));
  expect(book).not.toHaveBeenCalled();

  // When the Book tab is opened
  fireEvent.click(screen.getByRole('tab', { name: 'Book' }));

  // Then it asks once, for the position on the board
  await screen.findByRole('button', { name: 'Play e5' });
  expect(book).toHaveBeenCalledOnce();
});

it('keeps focus in the Book tab after a book move is played', async () => {
  // Given the Book tab, with the e4 button focused
  stubEditorBook();
  await renderEditor();
  fireEvent.click(screen.getByRole('tab', { name: 'Book' }));
  const button = await screen.findByRole('button', { name: 'Play e4' });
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
  fireEvent.click(nav('Editing tools'));
  expect(nav('Make main line')).toBeDisabled();
});

it('deletes the current move from the editing tools', async () => {
  // Given 1. e4 e5, with the editing tools open
  await renderEditor();
  await play('e2', 'e4');
  await play('e7', 'e5');
  fireEvent.click(screen.getByRole('button', { name: 'Editing tools' }));

  // When Delete is clicked
  fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

  // Then e5 is gone and the board is on e4
  expect(listedMoves()).toEqual(['e4']);
  expect(currentMove()).toBe('e4');
  expect(editorSquare('e5')).toHaveAccessibleName('e5');
});

it('greys out Delete at the start position', async () => {
  // Given 1. e4, with the editing tools open
  await renderEditor();
  await play('e2', 'e4');
  fireEvent.click(screen.getByRole('button', { name: 'Editing tools' }));
  expect(screen.getByRole('button', { name: 'Delete' })).toBeEnabled();

  // When going to the start
  fireEvent.click(nav('To start'));

  // Then there is no move to delete
  expect(screen.getByRole('button', { name: 'Delete' })).toBeDisabled();
});

it('plays from the start FEN on the board and in the book', async () => {
  // Given a tree starting after 4. c3, with Black to move
  stubLichessBook((board) =>
    board === 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R'
      ? bookReply(['d4', 2, 1, 1])
      : bookReply(),
  );
  await renderEditor([], BLACK_MOVE_4_FEN);
  expect(editorSquare('c4')).toHaveAccessibleName('c4, white bishop');

  // When Black plays Nf6 on the board, then White the book's d4
  await play('g8', 'f6');
  fireEvent.click(screen.getByRole('tab', { name: 'Book' }));
  fireEvent.click(await screen.findByRole('button', { name: 'Play d4' }));

  // Then both are on the board, numbered on from move 4
  expect(editorSquare('d4')).toHaveAccessibleName('d4, white pawn');
  fireEvent.click(screen.getByRole('tab', { name: 'Moves' }));
  expect(
    moveButtons().map((button) => button.getAttribute('aria-label')),
  ).toEqual(['4... Nf6', '5. d4']);

  // And so is the comment box
  fireEvent.click(nav('Editing tools'));
  expect(screen.getByRole('textbox')).toHaveAccessibleName('Comment on 5. d4');

  // And so is a new tree's name
  fireEvent.click(nav('New tree'));
  expect(screen.getByLabelText('Name')).toHaveValue('Italian: 5. d4');
});

it('starts a new tree from the current move, not the last one', async () => {
  // Given 1. e4 e5, stepped back to e4, with the editing tools open
  await renderEditor();
  await play('e2', 'e4');
  await play('e7', 'e5');
  fireEvent.click(nav('Back'));
  fireEvent.click(nav('Editing tools'));

  // When New tree is clicked
  fireEvent.click(nav('New tree'));

  // Then the dialog offers a tree from e4
  const dialog = screen.getByRole('dialog', { name: 'New move tree' });
  expect(within(dialog).getByLabelText('Name')).toHaveValue('Italian: 1. e4');

  // And cancelling leaves the editor on e4
  fireEvent.click(nav('Cancel'));
  expect(dialog).not.toBeInTheDocument();
  expect(currentMove()).toBe('e4');

  // And the tools are still open
  expect(nav('Editing tools')).toHaveAttribute('aria-expanded', 'true');
});

it('greys out New tree at the start position', async () => {
  // Given 1. e4, with the editing tools open
  await renderEditor();
  await play('e2', 'e4');
  fireEvent.click(nav('Editing tools'));
  expect(nav('New tree')).toBeEnabled();

  // When going to the start
  fireEvent.click(nav('To start'));

  // Then there is no line to start a tree from
  expect(nav('New tree')).toBeDisabled();
});

it('leaves the moves alone when an arrow key is pressed in the new tree dialog', async () => {
  // Given the new tree dialog open on 1. e4
  await renderEditor();
  await play('e2', 'e4');
  fireEvent.click(nav('Editing tools'));
  fireEvent.click(nav('New tree'));

  // When ← is pressed on one of its buttons
  fireEvent.keyDown(nav('Cancel'), { key: 'ArrowLeft' });

  // Then the board is still on e4
  expect(currentMove()).toBe('e4');
});

// mock-reason: creating the tree goes straight to Supabase, and these check
// what the editor saves once it has.
const stubCreatingTree = () =>
  vi
    .spyOn(window, 'fetch')
    .mockImplementation(async () =>
      Response.json({ id: 'a1b2', name: 'Sicilian' }, { status: 201 }),
    );

const createdTree = (create: ReturnType<typeof stubCreatingTree>) =>
  JSON.parse(String(create.mock.calls[0]![1]!.body));

const includeEarlierSwitch = () =>
  screen.getByRole('switch', { name: 'Include earlier moves' });

const anyRemoveSwitch = () => screen.getByRole('switch', { name: /^Remove/ });

const createTreeFrom = (
  moveIndex: number,
  { removeFromExistingTree = true, includeEarlier = true } = {},
) => {
  fireEvent.click(nav('Editing tools'));
  fireEvent.click(moveButtons()[moveIndex]!);
  fireEvent.click(nav('New tree'));
  if (removeFromExistingTree) fireEvent.click(anyRemoveSwitch());
  if (!includeEarlier) fireEvent.click(includeEarlierSwitch());
  fireEvent.click(nav('Create tree'));
};

const createdDialog = () =>
  screen.findByRole('dialog', { name: 'Sicilian has been created' });

const SICILIAN = [move('e4', move('e5'), move('c5', move('Nf3', move('d6'))))];

it('leaves the line in the tree unless asked to remove it', async () => {
  // Given 1. e4 e5 with the sideline 1... c5 2. Nf3 d6
  const create = stubCreatingTree();
  const { save } = await renderEditor(SICILIAN);

  // When a new tree is created from c5
  createTreeFrom(2, { removeFromExistingTree: false });

  // Then it holds the line to c5, and nothing is removed
  expect(await createdDialog()).not.toHaveTextContent('Removed');
  expect(createdTree(create).moves).toEqual([move('e4', move('c5'))]);
  expect(listedMoves()).toEqual(['e4', 'e5', 'c5', 'Nf3', 'd6']);
  expect(save).not.toHaveBeenCalled();
});

it('moves the line and the moves after it to the new tree', async () => {
  // Given 1. e4 e5 with the sideline 1... c5 2. Nf3 d6
  const create = stubCreatingTree();
  const { save } = await renderEditor(SICILIAN);

  // When a new tree is created from c5, removing the line
  createTreeFrom(2);

  // Then the new tree has the later moves too
  expect(await createdDialog()).toHaveTextContent(
    'Removed 1... c5 and the 2 moves after from Italian.',
  );
  expect(createdTree(create).moves).toEqual([
    move('e4', move('c5', move('Nf3', move('d6')))),
  ]);

  // And the removal is already saved, with the board on e4
  expect(save.mock.calls).toEqual([
    [{ moves: [move('e4', move('e5'))], version: 0 }],
  ]);
  expect(listedMoves()).toEqual(['e4', 'e5']);
  expect(currentMove()).toBe('e4');

  // And staying shuts the tools, moving the focus to their heading
  fireEvent.click(nav('Stay here'));
  expect(nav('Editing tools')).toHaveAttribute('aria-expanded', 'false');
  expect(nav('Editing tools')).toHaveFocus();
});

// 1. e4 c5 played, so White moves next, on move 2.
const AFTER_C5_FEN =
  'rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq c6 0 2';

it('starts the new tree from the current position without the earlier moves', async () => {
  // Given 1. e4 e5 with the sideline 1... c5 2. Nf3 d6
  const create = stubCreatingTree();
  const { save } = await renderEditor(SICILIAN);

  // When a new tree is created from c5, without the earlier moves
  createTreeFrom(2, { removeFromExistingTree: false, includeEarlier: false });

  // Then it starts after c5 with no moves, and nothing is removed
  expect(await createdDialog()).not.toHaveTextContent('Removed');
  expect(createdTree(create)).toMatchObject({
    start_fen: AFTER_C5_FEN,
    moves: [],
  });
  expect(save).not.toHaveBeenCalled();
});

it("starts the new tree further on from this one's own start position", async () => {
  // Given a tree that starts with Black to play move 4, and has 4... Nf6
  const create = stubCreatingTree();
  await renderEditor([move('Nf6')], BLACK_MOVE_4_FEN);

  // When a new tree is created from Nf6, without the earlier moves
  createTreeFrom(0, { removeFromExistingTree: false, includeEarlier: false });

  // Then it starts after Nf6
  await createdDialog();
  expect(createdTree(create).start_fen).toBe(
    'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/2P2N2/PP1P1PPP/RNBQK2R w KQkq - 1 5',
  );
});

it('moves only the later moves without the earlier ones', async () => {
  // Given 1. e4 c5 with the replies 2. Nf3 d6 and 2. c3
  const create = stubCreatingTree();
  const laterMoves = [move('Nf3', move('d6')), move('c3')];
  const { save } = await renderEditor([move('e4', move('c5', ...laterMoves))]);

  // When a new tree is created from c5, moving out the later moves
  createTreeFrom(1, { includeEarlier: false });

  // Then the new tree starts after c5, with both replies
  expect(await createdDialog()).toHaveTextContent(
    'Removed the 3 moves after 1... c5 from Italian.',
  );
  expect(createdTree(create)).toMatchObject({
    start_fen: AFTER_C5_FEN,
    moves: laterMoves,
  });

  // And the line to c5 stays, with the board still on it
  expect(save.mock.calls).toEqual([
    [{ moves: [move('e4', move('c5'))], version: 0 }],
  ]);
  expect(currentMove()).toBe('c5');
});

it('removes nothing when the remove switch was on, then hidden', async () => {
  // Given only 1. e4
  stubCreatingTree();
  const { save } = await renderEditor([move('e4')]);

  // When the line is to be removed, but then the earlier moves are left out
  createTreeFrom(0, { includeEarlier: false });

  // Then the tree keeps its move
  expect(await createdDialog()).not.toHaveTextContent('Removed');
  expect(listedMoves()).toEqual(['e4']);
  expect(save).not.toHaveBeenCalled();
});

it('offers to go to the new tree only once the removal is saved', async () => {
  // Given a removal still being saved
  stubCreatingTree();
  const { save } = await renderEditor(SICILIAN);
  let finish!: (version: number) => void;
  save.mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve;
    }),
  );
  createTreeFrom(2);
  await vi.waitFor(() => expect(save).toHaveBeenCalledOnce());
  expect(nav('Create tree')).toBeDisabled();
  expect(anyRemoveSwitch()).toBeDisabled();
  expect(includeEarlierSwitch()).toBeDisabled();

  // When it is saved
  await act(async () => finish(1));

  // Then the new tree can be gone to
  expect(await createdDialog()).toContainElement(nav('Go to new tree'));
});

it('keeps the dialog open when removing the line empties the tree', async () => {
  // Given only 1. e4
  stubCreatingTree();
  await renderEditor([move('e4')]);

  // When it is moved to a new tree
  createTreeFrom(0);

  // Then the new tree can be gone to, and staying shows the empty state
  expect(await createdDialog()).toContainElement(nav('Go to new tree'));
  fireEvent.click(nav('Stay here'));
  expect(screen.getByRole('tabpanel')).toHaveTextContent('No moves yet');
});

const rejectedSave = (code: string) =>
  new PostgrestError({ code, message: 'Failed', details: '', hint: '' });

it.each([
  ['57014', ' yet. Stay here to keep trying.'],
  [
    CHECK_VIOLATION,
    ", as it's still too big to save. Stay here and delete more moves.",
  ],
])("says why the removal couldn't be saved: %s", async (code, why) => {
  stubCreatingTree();
  const { save } = await renderEditor(SICILIAN);
  save.mockRejectedValueOnce(rejectedSave(code));

  createTreeFrom(2);

  expect(within(await createdDialog()).getByRole('alert')).toHaveTextContent(
    `Couldn't remove 1... c5 and the 2 moves after from Italian${why}`,
  );
});

it('saves a removal that failed before going to the new tree', async () => {
  // Given a removal that couldn't be saved the first time
  stubCreatingTree();
  const { save, router } = await renderEditor(SICILIAN);
  save.mockRejectedValueOnce(rejectedSave('57014'));
  createTreeFrom(2);
  await createdDialog();

  // When going to the new tree
  await press('Go to new tree');

  // Then the removal is saved first, then the page is left
  expect(save).toHaveBeenCalledTimes(2);
  expect(save).toHaveBeenLastCalledWith({
    moves: [move('e4', move('e5'))],
    version: 0,
  });
  await waitFor(() => expect(router.state.location.pathname).not.toBe('/'));
});

it('keeps the result on show when removing the line conflicts', async () => {
  // Given another tab has changed the tree
  stubCreatingTree();
  const { save } = await renderEditor(SICILIAN);
  save.mockRejectedValueOnce(rejectedSave(CONFLICT));

  // When a new tree is created from c5, removing the line
  createTreeFrom(2);

  // Then it still says the tree was created, and why the line wasn't removed
  expect(await createdDialog()).toHaveTextContent(
    'from Italian, as it was edited somewhere else. Stay here to choose which version to keep.',
  );

  // And after staying, keeping this version removes the line, and the dialog
  // doesn't come back
  await press('Stay here');
  expect(nav('Keep my version')).toBeEnabled();
  expect(
    screen.queryByRole('region', { name: 'Editing tools' }),
  ).not.toBeInTheDocument();
  await press('Keep my version');
  expect(save).toHaveBeenLastCalledWith({
    moves: [move('e4', move('e5'))],
    version: 8,
  });
  fireEvent.click(nav('Editing tools'));
  expect(nav('New tree')).toBeInTheDocument();
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

it('still removes the line when an earlier edit locks the editor first', async () => {
  // Given an edit that conflicts while the new tree is being created
  const create = stubCreatingTree();
  let finishCreating!: (response: Response) => void;
  create.mockReturnValueOnce(
    new Promise((resolve) => {
      finishCreating = resolve;
    }),
  );
  const { save } = await renderEditor(SICILIAN);
  await play('d2', 'd4');
  save.mockRejectedValueOnce(rejectedSave(CONFLICT));
  createTreeFrom(listedMoves().indexOf('c5'));
  await vi.waitFor(() => expect(save).toHaveBeenCalledOnce(), 3000);

  // When it has been created
  await act(async () =>
    finishCreating(
      Response.json({ id: 'a1b2', name: 'Sicilian' }, { status: 201 }),
    ),
  );

  // Then keeping this version saves without the line
  expect(await createdDialog()).toHaveTextContent('edited somewhere else');
  await press('Stay here');
  await press('Keep my version');
  expect(save).toHaveBeenLastCalledWith({
    moves: [move('e4', move('e5')), move('d4')],
    version: 8,
  });
});

it("removes nothing when the new tree couldn't be created", async () => {
  // Given creating trees fails
  stubCreatingTree().mockImplementation(async () =>
    Response.json({ code: '57014', message: 'Failed' }, { status: 500 }),
  );
  const { save } = await renderEditor(SICILIAN);

  // When one is created, removing the line
  createTreeFrom(2);

  // Then it says so, and the line is still there
  expect(await screen.findByRole('alert')).toHaveTextContent(
    "Couldn't create your move tree",
  );
  expect(listedMoves()).toEqual(['e4', 'e5', 'c5', 'Nf3', 'd6']);
  expect(save).not.toHaveBeenCalled();
});

const commentBox = () => screen.getByRole('textbox', { name: /^Comment/ });

const writeComment = (text: string) =>
  fireEvent.change(commentBox(), { target: { value: text } });

const listedComment = (name: RegExp) =>
  within(screen.getByRole('tabpanel')).queryByRole('button', { name });

it('lists the comment as it is typed, and drops it once cleared', async () => {
  // Given 1. e4, with the editing tools open
  await renderEditor();
  await play('e2', 'e4');
  fireEvent.click(nav('Editing tools'));

  // When a comment is written
  writeComment('Best by test');

  // Then the list shows it
  expect(listedComment(/^Edit comment on 1\. e4/)).toHaveTextContent(
    'Best by test',
  );

  // And clearing the box takes it away
  writeComment('');
  expect(listedComment(/^Edit comment/)).not.toBeInTheDocument();
});

it("shows each move's own comment in the box", async () => {
  // Given 1. e4 {Best by test} e5
  await renderEditor();
  await play('e2', 'e4');
  fireEvent.click(nav('Editing tools'));
  writeComment('Best by test');
  await play('e7', 'e5');
  expect(commentBox()).toHaveAccessibleName('Comment on 1... e5');
  expect(commentBox()).toHaveValue('');

  // When going back to e4
  fireEvent.click(nav('Back'));

  // Then its comment is back in the box
  expect(commentBox()).toHaveAccessibleName('Comment on 1. e4');
  expect(commentBox()).toHaveValue('Best by test');
});

it('opens a comment clicked in the list for editing', async () => {
  // Given 1. e4 {Best by test} e5, on e5 with the editing tools shut
  await renderEditor();
  await play('e2', 'e4');
  fireEvent.click(nav('Editing tools'));
  writeComment('Best by test');
  await play('e7', 'e5');
  fireEvent.click(nav('Editing tools'));

  // When e4's comment is clicked
  fireEvent.click(listedComment(/^Edit comment on 1\. e4/)!);

  // Then the board is on e4 and the box has the focus, at the end of the text
  expect(currentMove()).toBe('e4');
  expect(commentBox()).toHaveValue('Best by test');
  expect(commentBox()).toHaveFocus();
  expect(commentBox()).toHaveProperty('selectionStart', 12);
});

const E4_WITH_REPLIES = move('e4', move('e5'), move('c5'));

it.each<[string, () => unknown, MoveNode[]]>([
  [
    'a move is played on the board',
    () => play('g1', 'f3'),
    [move('e4', move('e5'), move('c5', move('Nf3')))],
  ],
  [
    'a line is made the main line',
    () => fireEvent.click(nav('Make main line')),
    [move('e4', move('c5'), move('e5'))],
  ],
  [
    'a move is promoted',
    () => fireEvent.click(nav('Promote')),
    [move('e4', move('c5'), move('e5'))],
  ],
  [
    'a move is deleted',
    () => fireEvent.click(nav('Delete')),
    [move('e4', move('e5'))],
  ],
  [
    'a comment is written',
    () => writeComment('Sicilian'),
    [move('e4', move('e5'), { ...move('c5'), comment: 'Sicilian' })],
  ],
])('saves the moves a second after %s', async (_, edit, edited) => {
  // Given 1. e4 e5 with the sideline 1... c5, on c5
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const { save } = await renderEditor([E4_WITH_REPLIES]);
  fireEvent.click(nav('Editing tools'));
  fireEvent.click(moveButtons()[2]!);

  // When it is edited
  await edit();

  // Then the edited moves are saved, once a second has passed
  expect(save).not.toHaveBeenCalled();
  await act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS));
  expect(save.mock.calls).toEqual([[{ moves: edited, version: 0 }]]);
});

it("doesn't save when only stepping through the moves", async () => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const { save } = await renderEditor([E4_WITH_REPLIES]);

  fireEvent.click(nav('To end'));
  fireEvent.click(nav('Back'));
  await act(() => vi.advanceTimersByTimeAsync(AUTOSAVE_DELAY_MS * 5));

  expect(save).not.toHaveBeenCalled();
});

it('saves a move just played before leaving the page', async () => {
  // Given a move played less than a second ago
  const { save, router } = await renderEditor();
  await play('e2', 'e4');

  // When leaving
  await act(() => router.navigate('/move-trees'));

  // Then the move is saved first, then the page is left
  expect(screen.getByRole('dialog')).toBeInTheDocument();
  expect(save.mock.calls).toEqual([[{ moves: [move('e4')], version: 0 }]]);
  await waitFor(() =>
    expect(router.state.location.pathname).toBe('/move-trees'),
  );
});

it('refuses a move over a cap and says why, until dismissed', async () => {
  // Given a tree with no room for another move
  const comment = 'a'.repeat(MAX_MOVES_BYTES - 60);
  await renderEditor([{ ...move('e4'), comment }]);

  // When one is played
  await play('d2', 'd4');

  // Then it isn't added, and the notice says why
  expect(listedMoves()).toEqual(['e4']);
  const firstAlert = screen.getByRole('alert');
  expect(firstAlert).toHaveTextContent('This move tree is full');

  // And a second refusal gives a new alert, there until dismissed
  await play('c2', 'c4');
  expect(screen.getByRole('alert')).not.toBe(firstAlert);
  fireEvent.click(nav('Dismiss'));
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

const SAVED = { ...move('e4', move('e5')), comment: 'Best by test' };
const MOVES_WITH_D4 = [SAVED, move('d4')];

async function renderLockedEditor(code: string) {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  const { save } = await renderEditor([SAVED]);
  save.mockRejectedValue(rejectedSave(code));
  await play('d2', 'd4');
  await act(() =>
    vi.advanceTimersByTimeAsync(
      AUTOSAVE_DELAY_MS + FIRST_RETRY_DELAY_MS * 2 ** (MAX_FAILURES - 1),
    ),
  );
  save.mockReset().mockResolvedValue(9);
  return save;
}

it('turns editing off when saving keeps failing, but not browsing', async () => {
  // Given saves that keep failing
  await renderLockedEditor('57014');
  expect(screen.getByRole('alert')).toHaveTextContent("Can't save right now");

  // When going to e4, and trying to edit there
  fireEvent.click(moveButtons()[0]!);
  expect(currentMove()).toBe('e4');
  await play('c7', 'c5');
  const comment = listedComment(/^Edit comment on 1\. e4/)!;
  expect(comment).toHaveAttribute('aria-disabled', 'true');
  fireEvent.click(comment);

  // Then nothing changes, and the editing tools are gone
  expect(listedMoves()).toEqual(['e4', 'd4', 'e5']);
  expect(
    screen.queryByRole('region', { name: 'Editing tools' }),
  ).not.toBeInTheDocument();
});

it('carries on editing once trying again saves', async () => {
  const save = await renderLockedEditor('57014');

  await press('Try again');

  expect(save.mock.calls).toEqual([[{ moves: MOVES_WITH_D4, version: 0 }]]);
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  await play('d7', 'd5');
  expect(currentMove()).toBe('d5');
});

it('goes back to the last saved moves on reverting', async () => {
  await renderLockedEditor('57014');

  await press('Revert to last saved');

  expect(listedMoves()).toEqual(['e4', 'e5']);
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('keeps this version after a change in another tab', async () => {
  const save = await renderLockedEditor(CONFLICT);
  expect(screen.getByRole('alert')).toHaveTextContent('Edited somewhere else');

  await press('Keep my version');

  expect(save.mock.calls).toEqual([[{ moves: MOVES_WITH_D4, version: 8 }]]);
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it.each([
  ['Try again', '57014'],
  ['Revert to last saved', '57014'],
  ['Keep my version', CONFLICT],
])('moves the focus to the board once "%s" unlocks it', async (name, code) => {
  await renderLockedEditor(code);
  nav(name).focus();

  await press(name);

  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(screen.getByRole('group', { name: 'Board' })).toHaveFocus();
});

it('leaves the focus alone on unlocking when it is outside the card', async () => {
  // Given a save being tried again, with the focus moved to a move since
  const save = await renderLockedEditor('57014');
  let finish!: (version: number) => void;
  save.mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve;
    }),
  );
  await press('Try again');
  const e4 = moveButtons()[0]!;
  e4.focus();

  // When it saves
  await act(async () => finish(9));

  // Then the focus stays there
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  expect(e4).toHaveFocus();
});

it('follows the board settings', async () => {
  await renderEditor([], null, undefined, {
    animate_pieces: false,
    show_move_hints: false,
  });

  fireEvent.click(editorSquare('g1'));

  expect(editorSquare('g1')).toHaveClass('board-square-selected');
  expect(editorSquare('f3')).not.toHaveClass('board-square-target');
  expect(document.querySelector('.board-piece')).toHaveClass(
    'board-piece-still',
  );
});
