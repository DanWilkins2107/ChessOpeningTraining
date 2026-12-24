import type { createTestUser } from '../../../tests-shared/testUser';

type Client = Awaited<
  ReturnType<Awaited<ReturnType<typeof createTestUser>>['signedInClient']>
>;

// Inserts a folder or move tree as the client's user, returning its id.
export async function insertRow(
  client: Client,
  table: 'folders' | 'move_trees',
  row: Record<string, string>,
) {
  const { data, error } = await client
    .from(table)
    .insert(row)
    .select('id')
    .single();
  if (error) throw error;
  return data.id;
}
