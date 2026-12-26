import { authUserQuery } from '../shared/authUserQuery/authUserQuery';
import { createQueryClient } from '../elements/createQueryClient/createQueryClient';
import { buildUser } from './buildUser';
import type { Repertoire } from '../shared/Repertoire/Repertoire';
import { REPERTOIRE_QUERY_KEY } from '../shared/useRepertoire/useRepertoire.constants';

export function repertoireClient(repertoire: Repertoire) {
  const client = createQueryClient();
  client.setQueryData(authUserQuery.queryKey, buildUser({ id: 'user' }));
  client.setQueryData([REPERTOIRE_QUERY_KEY, 'user'], repertoire);
  return client;
}
