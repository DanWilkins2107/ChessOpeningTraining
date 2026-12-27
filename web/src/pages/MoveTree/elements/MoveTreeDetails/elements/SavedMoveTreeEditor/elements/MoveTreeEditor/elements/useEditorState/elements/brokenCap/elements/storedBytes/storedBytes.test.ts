import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../../../tests-shared/moveNode';
import { storedBytes } from './storedBytes';

const bytes = (text: string) => new TextEncoder().encode(text).length;

it('measures moves as Postgres writes them, with spaced separators', () => {
  const tree = [move('e4', move('e5'), move('c5')), move('d4')];

  expect(storedBytes(tree)).toBe(
    bytes(
      '[{"san": "e4", "children": [{"san": "e5", "children": []}, {"san": "c5", "children": []}]}, {"san": "d4", "children": []}]',
    ),
  );
});

it('adds nothing for separators and quotes inside a comment', () => {
  const tree = [{ ...move('e4'), comment: 'a,b: "c, d" \\ é😀\n' }];

  expect(storedBytes(tree)).toBe(
    bytes(
      '[{"san": "e4", "children": [], "comment": "a,b: \\"c, d\\" \\\\ é😀\\n"}]',
    ),
  );
});
