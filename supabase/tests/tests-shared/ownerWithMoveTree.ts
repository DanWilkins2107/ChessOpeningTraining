import type { MoveNode } from '../../../web/src/shared/MoveNode/MoveNode';
import { signedInUser } from './testUsers';

export async function ownerWithMoveTree(moves?: MoveNode[]) {
  const { client } = await signedInUser();
  const { data, error } = await client
    .from('move_trees')
    .insert({ name: 'Main line', side: 'black', moves })
    .select('id')
    .single();
  if (error) throw error;
  return { client, id: data.id };
}
