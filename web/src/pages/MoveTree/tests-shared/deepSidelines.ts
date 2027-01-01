import type { MoveNode } from '../../../shared/MoveNode/MoveNode';
import { move } from '../../../tests-shared/moveNode';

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
