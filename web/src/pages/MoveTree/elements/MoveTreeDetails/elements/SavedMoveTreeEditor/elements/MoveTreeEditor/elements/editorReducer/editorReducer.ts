import type { PartialMove } from 'chess.ts';
import { findMoveNode } from '../../../../../../../../../../shared/findMoveNode/findMoveNode';
import type { MoveNode } from '../../../../../../../../../../shared/MoveNode/MoveNode';
import { deleteMoveFromMoves } from './elements/deleteMoveFromMoves/deleteMoveFromMoves';
import { makeMainLine } from './elements/makeMainLine/makeMainLine';
import { playMove } from './elements/playMove/playMove';
import { promoteMove } from './elements/promoteMove/promoteMove';
import { setMoveComment } from './elements/setMoveComment/setMoveComment';

// `path` is the line last walked and `ply` how far along it the board is, so
// forward retraces the line after going back.
type EditorState = { tree: MoveNode[]; path: string[]; ply: number };

type PlayAction = {
  type: 'play';
  move: string | PartialMove;
  startFen?: string;
};

type EditorAction =
  | PlayAction
  | { type: 'back' }
  | { type: 'forward' }
  | { type: 'toStart' }
  | { type: 'toEnd' }
  | { type: 'jump'; line: string[] }
  | { type: 'comment'; text: string }
  | { type: 'makeMainLine' }
  | { type: 'promote' }
  | { type: 'delete' };

const childrenAt = (tree: MoveNode[], line: string[]) =>
  line.length === 0 ? tree : (findMoveNode(tree, line)?.children ?? []);

const startsWith = (path: string[], line: string[]) =>
  line.length <= path.length && line.every((san, i) => san === path[i]);

const walkTo = (state: EditorState, path: string[], ply: number) => ({
  ...state,
  path,
  ply,
});

function play(state: EditorState, { move, startFen }: PlayAction): EditorState {
  const line = state.path.slice(0, state.ply);
  const played = playMove(state.tree, line, move, startFen);
  if (played === null) return state;
  return {
    tree: played.tree,
    path: startsWith(state.path, played.line) ? state.path : played.line,
    ply: played.line.length,
  };
}

function forward(state: EditorState): EditorState {
  const { path, ply } = state;
  if (ply < path.length) return walkTo(state, path, ply + 1);
  const [next] = childrenAt(state.tree, path);
  return next ? walkTo(state, [...path, next.san], ply + 1) : state;
}

function toEnd(state: EditorState): EditorState {
  const path = [...state.path];
  let [next] = childrenAt(state.tree, path);
  while (next) {
    path.push(next.san);
    [next] = next.children;
  }
  return walkTo(state, path, path.length);
}

const jump = (state: EditorState, line: string[]) =>
  walkTo(state, startsWith(state.path, line) ? state.path : line, line.length);

function deleteCurrent(state: EditorState): EditorState {
  if (state.ply === 0) return state;
  const line = state.path.slice(0, state.ply);
  const parent = line.slice(0, -1);
  return {
    tree: deleteMoveFromMoves(state.tree, line),
    path: parent,
    ply: parent.length,
  };
}

const comment = (state: EditorState, text: string): EditorState => ({
  ...state,
  tree: setMoveComment(state.tree, state.path.slice(0, state.ply), text),
});

// Returns the same state when nothing moves, so callers can tell.
function reorder(
  state: EditorState,
  reorderTree: (tree: MoveNode[], line: string[]) => MoveNode[],
): EditorState {
  const tree = reorderTree(state.tree, state.path.slice(0, state.ply));
  return tree === state.tree ? state : { ...state, tree };
}

type SimpleAction = Exclude<EditorAction['type'], 'play' | 'jump' | 'comment'>;

const SIMPLE_ACTIONS: Record<
  SimpleAction,
  (state: EditorState) => EditorState
> = {
  back: (state) => walkTo(state, state.path, Math.max(0, state.ply - 1)),
  forward,
  toStart: (state) => walkTo(state, state.path, 0),
  toEnd,
  makeMainLine: (state) => reorder(state, makeMainLine),
  promote: (state) => reorder(state, promoteMove),
  delete: deleteCurrent,
};

export function editorReducer(
  state: EditorState,
  action: EditorAction,
): EditorState {
  if (action.type === 'play') return play(state, action);
  if (action.type === 'jump') return jump(state, action.line);
  if (action.type === 'comment') return comment(state, action.text);
  return SIMPLE_ACTIONS[action.type](state);
}
