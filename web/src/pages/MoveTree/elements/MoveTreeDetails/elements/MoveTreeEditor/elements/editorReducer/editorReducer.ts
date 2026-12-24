import type { PartialMove } from 'chess.ts';
import { findMoveNode } from '../../../../../../../../shared/findMoveNode/findMoveNode';
import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode';
import { playMove } from './elements/playMove/playMove';

// `path` is the line last walked and `ply` how far along it the board is, so
// forward retraces the line after going back.
type EditorState = { tree: MoveNode[]; path: string[]; ply: number };

type EditorAction =
  | { type: 'play'; move: string | PartialMove }
  | { type: 'back' }
  | { type: 'forward' }
  | { type: 'toStart' }
  | { type: 'toEnd' }
  | { type: 'jump'; line: string[] }
  | { type: 'comment'; text: string };

const childrenAt = (tree: MoveNode[], line: string[]) =>
  line.length === 0 ? tree : (findMoveNode(tree, line)?.children ?? []);

const startsWith = (path: string[], line: string[]) =>
  line.length <= path.length && line.every((san, i) => san === path[i]);

const walkTo = (state: EditorState, path: string[], ply: number) => ({
  ...state,
  path,
  ply,
});

function play(state: EditorState, move: string | PartialMove): EditorState {
  const line = state.path.slice(0, state.ply);
  const played = playMove(state.tree, line, move);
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

const setComment = (
  nodes: MoveNode[],
  [san, ...rest]: string[],
  text: string,
): MoveNode[] =>
  nodes.map((node) => {
    if (node.san !== san) return node;
    if (rest.length > 0)
      return { ...node, children: setComment(node.children, rest, text) };
    return { ...node, comment: text.trim() ? text : undefined };
  });

type Step = Exclude<EditorAction['type'], 'play' | 'jump' | 'comment'>;

const STEPS: Record<Step, (state: EditorState) => EditorState> = {
  back: (state) => walkTo(state, state.path, Math.max(0, state.ply - 1)),
  forward,
  toStart: (state) => walkTo(state, state.path, 0),
  toEnd,
};

export function editorReducer(
  state: EditorState,
  action: EditorAction,
): EditorState {
  if (action.type === 'play') return play(state, action.move);
  if (action.type === 'jump') return jump(state, action.line);
  if (action.type === 'comment') {
    const line = state.path.slice(0, state.ply);
    return { ...state, tree: setComment(state.tree, line, action.text) };
  }
  return STEPS[action.type](state);
}
