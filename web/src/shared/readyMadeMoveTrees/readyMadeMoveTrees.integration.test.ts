import { expect, it } from 'vitest';
import { adminClient } from '../../tests-shared/testUser';
import { ENDGAMES, OPENINGS } from './readyMadeMoveTrees.constants';

it.each([...OPENINGS, ...ENDGAMES])(
  'has the same $name in the database',
  async ({ id, name, side, moves, startFen }) => {
    // Given a ready-made move tree

    // When the database's copy of it is read
    const { data } = await adminClient
      .from('ready_made_move_trees')
      .select()
      .eq('id', id)
      .maybeSingle();

    // Then they match
    expect(
      data,
      'Run `npm run db:ready-made-move-trees` to write a migration',
    ).toEqual({ id, name, side, moves, start_fen: startFen ?? null });
  },
);
