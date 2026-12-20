import type { PartialMove } from 'chess.ts';
import { findMoveNode } from '../../../../shared/findMoveNode/findMoveNode';
import type { MoveNode } from '../../../../shared/MoveNode/MoveNode';
import { deleteMoveFromMoves } from '../../../../elements/deleteMoveFromMoves/deleteMoveFromMoves';
import { playMove } from '../playMove/playMove';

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
  | { type: 'delete' }
  | { type: 'promote' }
  | { type: 'mainLine' };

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

function remove(state: EditorState): EditorState {
  if (state.ply === 0) return state;
  const line = state.path.slice(0, state.ply);
  const parent = line.slice(0, -1);
  return {
    tree: deleteMoveFromMoves(state.tree, line),
    path: parent,
    ply: parent.length,
  };
}

// Prototype: reorder siblings along the current line.
const reorder = (
  nodes: MoveNode[],
  line: string[],
  pick: (nodes: MoveNode[], index: number, last: boolean) => MoveNode[],
): MoveNode[] => {
  const [san, ...rest] = line;
  const index = nodes.findIndex((node) => node.san === san);
  if (index < 0) return nodes;
  const withChildren = nodes.map((node, i) =>
    i === index && rest.length > 0
      ? { ...node, children: reorder(node.children, rest, pick) }
      : node,
  );
  return pick(withChildren, index, rest.length === 0);
};

const toFront = (nodes: MoveNode[], index: number) =>
  index === 0 ? nodes : [nodes[index], ...nodes.filter((_, i) => i !== index)];

function promote(state: EditorState): EditorState {
  if (state.ply === 0) return state;
  const line = state.path.slice(0, state.ply);
  return {
    ...state,
    tree: reorder(state.tree, line, (nodes, index, last) => {
      if (!last || index === 0) return nodes;
      const next = [...nodes];
      [next[index - 1], next[index]] = [next[index], next[index - 1]];
      return next;
    }),
  };
}

function mainLine(state: EditorState): EditorState {
  if (state.ply === 0) return state;
  const line = state.path.slice(0, state.ply);
  return {
    ...state,
    tree: reorder(state.tree, line, (nodes, index) => toFront(nodes, index)),
  };
}

type Step = Exclude<
  EditorAction['type'],
  'play' | 'jump' | 'delete' | 'promote' | 'mainLine'
>;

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
  if (action.type === 'delete') return remove(state);
  if (action.type === 'promote') return promote(state);
  if (action.type === 'mainLine') return mainLine(state);
  return STEPS[action.type](state);
}
