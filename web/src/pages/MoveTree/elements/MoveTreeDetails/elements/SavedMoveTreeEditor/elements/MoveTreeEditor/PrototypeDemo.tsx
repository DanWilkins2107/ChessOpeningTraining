// PROTOTYPE: auth-free editor with a fake save and tiny caps, for screenshots.
import type { MoveNode } from '../../../../../../../../shared/MoveNode/MoveNode';
import type { SavedMoves } from '../../shared/SavedMoves/SavedMoves';
import { MoveTreeEditor } from './MoveTreeEditor';

const line = (sans: string[]): MoveNode[] =>
  sans.length ? [{ san: sans[0]!, children: line(sans.slice(1)) }] : [];
const ruy = line(['e4', 'e5', 'Nf3', 'Nc6', 'Bb5']);
ruy[0]!.children[0]!.children[0]!.children[0]!.children.push(
  ...line(['Bc4', 'Bc5']),
);
const lines = (moves: MoveNode[]): number =>
  moves.reduce((n, m) => n + (lines(m.children) || 1), 0);
const depth = (moves: MoveNode[]): number =>
  Math.max(0, ...moves.map((m) => 1 + depth(m.children)));

const capMessage = (moves: MoveNode[]) => {
  if (lines(moves) > 2) return 'Moves can have at most 1000 lines';
  if (depth(moves) > 7) return 'A line can be at most 600 plies';
};

const save = async ({ moves, version }: SavedMoves) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const message = capMessage(moves);
  if (message) throw Object.assign(new Error(message), { code: '23514' });
  return version + 1;
};

export const PrototypeDemo = () => (
  <MoveTreeEditor
    title={{ id: 'x', name: 'Ruy Lopez', refetch: async () => {} }}
    side="white"
    saved={{ moves: ruy, version: 1 }}
    save={save}
  />
);
