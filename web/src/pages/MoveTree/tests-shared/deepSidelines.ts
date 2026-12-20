import type { MoveNode } from '../../../shared/MoveNode/MoveNode';
import { move } from '../../../tests-shared/moveNode';

// 1. e4 e5 2. Nf3, with sidelines four levels deep, each branching off the
// first move of the one above it:
// (1... c5 2. Nf3 (2. c3 d5 (2... Nf6 3. e5 (3. Nc3 d5 (3... e6 4. Nf3)))))
export const deepSidelines: MoveNode[] = [
  move(
    'e4',
    move('e5', move('Nf3')),
    move(
      'c5',
      move('Nf3'),
      move(
        'c3',
        move('d5'),
        move(
          'Nf6',
          move('e5'),
          move('Nc3', move('d5'), move('e6', move('Nf3'))),
        ),
      ),
    ),
  ),
];
