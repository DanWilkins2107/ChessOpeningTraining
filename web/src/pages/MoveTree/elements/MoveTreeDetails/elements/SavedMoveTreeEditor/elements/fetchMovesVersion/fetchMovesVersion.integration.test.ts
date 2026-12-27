import { expect, it } from 'vitest';
import { move } from '../../../../../../../../tests-shared/moveNode';
import { createTestUser } from '../../../../../../../../tests-shared/testUser';
import { fetchMovesVersion } from './fetchMovesVersion';

async function ownerWithTree() {
  const owner = await createTestUser();
  const client = await owner.signedInClient();
  const { data, error } = await client
    .from('move_trees')
    .insert({ name: 'Caro-Kann', side: 'black' })
    .select('id')
    .single();
  if (error) throw error;
  return { owner, client, moveTreeId: data.id };
}

it('gets the version of the moves stored now', async () => {
  // Given a tree whose moves were saved in another tab
  const { owner, client, moveTreeId } = await ownerWithTree();
  await owner.signIn();
  expect(await fetchMovesVersion(moveTreeId)).toBe(0);
  const { error } = await client.rpc('save_moves', {
    id: moveTreeId,
    moves: [move('e4')],
    moves_version: 0,
  });
  expect(error).toBeNull();

  // When the version is fetched again, then it is the newer one
  expect(await fetchMovesVersion(moveTreeId)).toBe(1);
});

it("fails for someone else's tree", async () => {
  const { moveTreeId } = await ownerWithTree();
  const nonOwner = await createTestUser();
  await nonOwner.signIn();

  await expect(fetchMovesVersion(moveTreeId)).rejects.toMatchObject({
    code: 'PGRST116',
  });
});
