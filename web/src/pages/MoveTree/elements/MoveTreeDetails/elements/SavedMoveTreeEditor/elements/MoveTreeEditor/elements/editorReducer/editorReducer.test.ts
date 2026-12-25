import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../tests-shared/moveNode';
import { editorReducer } from './editorReducer';

const state = (
  tree: EditorState['tree'],
  path: string[],
  ply = path.length,
): EditorState => ({ tree, path, ply });

const run = (from: EditorState, ...actions: EditorAction[]) =>
  actions.reduce(editorReducer, from);

type EditorState = Parameters<typeof editorReducer>[0];
type EditorAction = Parameters<typeof editorReducer>[1];

// 1. e4 e5 2. Nf3, with 1... c5 as a sideline
const ITALIAN = [move('e4', move('e5', move('Nf3')), move('c5'))];

it('plays a move into an empty tree and moves onto it', () => {
  // Given an empty tree at the start

  // When e4 is played
  const next = run(state([], []), { type: 'play', move: 'e4' });

  // Then the tree holds e4 and the board is on it
  expect(next).toEqual(state([move('e4')], ['e4']));
});

it('ignores an illegal move', () => {
  // Given an empty tree at the start
  const start = state([], []);

  // When an illegal move is played
  const next = run(start, { type: 'play', move: 'e5' });

  // Then nothing changes
  expect(next).toBe(start);
});

it('adds a sideline when a different move is played after going back', () => {
  // Given 1. e4 e5 2. Nf3, back on 1. e4
  const onE4 = state(ITALIAN.slice(0, 1), ['e4', 'e5', 'Nf3'], 1);

  // When d5 is played
  const next = run(onE4, { type: 'play', move: 'd5' });

  // Then d5 joins the tree after e5, and the walked line is now e4 d5
  expect(next.tree).toEqual([
    move('e4', move('e5', move('Nf3')), move('c5'), move('d5')),
  ]);
  expect(next.path).toEqual(['e4', 'd5']);
  expect(next.ply).toBe(2);
});

it('keeps the walked line when the move played is the next one on it', () => {
  // Given 1. e4 e5 2. Nf3, back on 1. e4
  const onE4 = state(ITALIAN, ['e4', 'e5', 'Nf3'], 1);

  // When e5 is played again
  const next = run(onE4, { type: 'play', move: 'e5' });

  // Then forward still leads on to Nf3
  expect(next).toEqual(state(ITALIAN, ['e4', 'e5', 'Nf3'], 2));
});

it('steps back one move, stopping at the start', () => {
  const onE5 = state(ITALIAN, ['e4', 'e5']);

  expect(run(onE5, { type: 'back' }).ply).toBe(1);
  expect(
    run(onE5, { type: 'back' }, { type: 'back' }, { type: 'back' }).ply,
  ).toBe(0);
});

it('goes to the start, keeping the line to come back along', () => {
  const onNf3 = state(ITALIAN, ['e4', 'e5', 'Nf3']);

  expect(run(onNf3, { type: 'toStart' })).toEqual(
    state(ITALIAN, ['e4', 'e5', 'Nf3'], 0),
  );
});

it('steps forward along the walked line, not the main line', () => {
  // Given the c5 sideline was walked, then back to the start
  const atStart = state(ITALIAN, ['e4', 'c5'], 0);

  // When stepping forward twice
  const next = run(atStart, { type: 'forward' }, { type: 'forward' });

  // Then the board is on the sideline's c5
  expect(next).toEqual(state(ITALIAN, ['e4', 'c5']));
});

it('steps forward onto the main line once the walked line runs out', () => {
  // Given the board on 1. e4, at the end of the walked line
  const onE4 = state(ITALIAN, ['e4']);

  // When stepping forward
  const next = run(onE4, { type: 'forward' });

  // Then it follows the first reply, e5
  expect(next).toEqual(state(ITALIAN, ['e4', 'e5']));
});

it('stays put stepping forward at the end of the tree', () => {
  const onNf3 = state(ITALIAN, ['e4', 'e5', 'Nf3']);

  expect(run(onNf3, { type: 'forward' })).toBe(onNf3);
});

it('steps forward onto the first move from an empty line', () => {
  expect(run(state(ITALIAN, []), { type: 'forward' })).toEqual(
    state(ITALIAN, ['e4']),
  );
});

it('stays put stepping forward from a line the tree does not have', () => {
  const offTree = state(ITALIAN, ['d4']);

  expect(run(offTree, { type: 'forward' })).toBe(offTree);
});

it('goes to the end of the walked line, then on down the main line', () => {
  // Given the walked line 1. e4, back at the start
  const atStart = state(ITALIAN, ['e4'], 0);

  // When going to the end
  const next = run(atStart, { type: 'toEnd' });

  // Then it is on 2. Nf3
  expect(next).toEqual(state(ITALIAN, ['e4', 'e5', 'Nf3']));
});

it('jumps to a move off the walked line, which becomes the walked line', () => {
  const onNf3 = state(ITALIAN, ['e4', 'e5', 'Nf3']);

  expect(run(onNf3, { type: 'jump', line: ['e4', 'c5'] })).toEqual(
    state(ITALIAN, ['e4', 'c5']),
  );
});

it('jumps back along the walked line, keeping the line to come back along', () => {
  const onNf3 = state(ITALIAN, ['e4', 'e5', 'Nf3']);

  expect(run(onNf3, { type: 'jump', line: ['e4'] })).toEqual(
    state(ITALIAN, ['e4', 'e5', 'Nf3'], 1),
  );
});

it('makes the line up to the current move the main line, staying on it', () => {
  // Given 1. e4 c5 walked as a sideline of 1. d4, back on e4
  const tree = [move('d4'), move('e4', move('e5'), move('c5'))];
  const onE4 = state(tree, ['e4', 'c5'], 1);

  // When it is made the main line
  const next = run(onE4, { type: 'makeMainLine' });

  // Then only e4 moves first, and forward still leads on to c5
  expect(next).toEqual(
    state([move('e4', move('e5'), move('c5')), move('d4')], ['e4', 'c5'], 1),
  );
});

it('promotes the current move, staying on it', () => {
  // Given the board on 1... c6, the last of three replies
  const tree = [move('e4', move('e5'), move('c5'), move('c6'))];
  const onC6 = state(tree, ['e4', 'c6']);

  // When it is promoted
  const next = run(onC6, { type: 'promote' });

  // Then it swaps with c5
  expect(next).toEqual(
    state([move('e4', move('e5'), move('c6'), move('c5'))], ['e4', 'c6']),
  );
});

it.each(['makeMainLine', 'promote'] as const)(
  'changes nothing when %s has nothing to move',
  (type) => {
    const onE5 = state(ITALIAN, ['e4', 'e5']);

    expect(run(onE5, { type })).toBe(onE5);
  },
);

it('deletes the current move and everything after it, stepping back to its parent', () => {
  // Given 1. e4 e5 2. Nf3, back on 1... e5
  const onE5 = state(ITALIAN, ['e4', 'e5', 'Nf3'], 2);

  // When it is deleted
  const next = run(onE5, { type: 'delete' });

  // Then e5 and Nf3 are gone, the sideline stays, and the board is on e4
  expect(next).toEqual(state([move('e4', move('c5'))], ['e4']));
});

it('deletes the first move, leaving the board at the start', () => {
  const onE4 = state(ITALIAN, ['e4']);

  expect(run(onE4, { type: 'delete' })).toEqual(state([], []));
});

it('deletes nothing at the start', () => {
  const atStart = state(ITALIAN, ['e4', 'e5'], 0);

  expect(run(atStart, { type: 'delete' })).toBe(atStart);
});

it('comments on the current move, keeping the line to come back along', () => {
  // Given 1. e4 e5 2. Nf3, back on 1. e4
  const onE4 = state(ITALIAN, ['e4', 'e5', 'Nf3'], 1);

  // When a comment is written
  const next = run(onE4, { type: 'comment', text: 'Best by test' });

  // Then e4 has it, and the board hasn't moved
  expect(next).toEqual(
    state(
      [{ ...ITALIAN[0]!, comment: 'Best by test' }],
      ['e4', 'e5', 'Nf3'],
      1,
    ),
  );
});
