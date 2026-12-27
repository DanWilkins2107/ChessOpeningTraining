import type { MoveNode } from '../../../../../../../../../../../../../../shared/MoveNode/MoveNode';

const STRING_OR_SEPARATOR = /"(?:[^"\\]|\\.)*"|[,:]/g;

// The size the database measures: Postgres writes jsonb with a space after each
// comma and colon, which JSON.stringify leaves out.
export function storedBytes(tree: MoveNode[]): number {
  const text = JSON.stringify(tree).replace(STRING_OR_SEPARATOR, (token) =>
    token.length === 1 ? `${token} ` : token,
  );
  return new TextEncoder().encode(text).length;
}
