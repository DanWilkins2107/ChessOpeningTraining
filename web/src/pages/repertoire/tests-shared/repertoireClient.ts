import { authUserQuery } from '../../../shared/authUserQuery/authUserQuery';
import { createQueryClient } from '../../../elements/createQueryClient/createQueryClient';
import { buildUser } from '../../../tests-shared/buildUser';
import type { Repertoire } from '../elements/RepertoireList/shared/Repertoire/Repertoire';
import { REPERTOIRE_QUERY_KEY } from '../elements/RepertoireList/shared/useRepertoire/useRepertoire.constants';

// A query client with a signed-in user whose repertoire has loaded.
export function repertoireClient(repertoire: Repertoire) {
  const client = createQueryClient();
  client.setQueryData(authUserQuery.queryKey, buildUser({ id: 'user' }));
  client.setQueryData([REPERTOIRE_QUERY_KEY, 'user'], repertoire);
  return client;
}
