import { QueryClient } from '@tanstack/react-query';
import { supabase } from '../../supabase';
import { authUserQuery } from '../authUserQuery/authUserQuery';
import { QUERY_CLIENT_DEFAULT_OPTIONS } from './createQueryClient.constants';

export function createQueryClient() {
  const client = new QueryClient({
    defaultOptions: QUERY_CLIENT_DEFAULT_OPTIONS,
  });
  // PROTOTYPE: fake signed-in user and repertoire, no Supabase needed.
  void supabase;
  client.setQueryDefaults(['repertoire'], { staleTime: Infinity });
  const fakeUser = { id: 'proto', email: 'proto@example.com' };
  client.setQueryData(authUserQuery.queryKey, fakeUser as never);
  client.setQueryData(['repertoire', 'proto'], {
    folders: [
      { id: 'f1', name: 'Italian Game', parent_id: null },
      { id: 'f2', name: 'Sicilian Defence', parent_id: null },
      { id: 'f3', name: 'Queens Gambit Declined - Exchange and Harrwitz lines', parent_id: null },
    ],
    move_trees: [
      { id: 'm1', name: 'Giuoco Piano', side: 'white', folder_id: 'f1' },
      { id: 'm2', name: 'Evans Gambit', side: 'white', folder_id: 'f1' },
      { id: 'm3', name: 'Two Knights', side: 'black', folder_id: 'f1' },
      { id: 'm4', name: 'Najdorf', side: 'black', folder_id: 'f2' },
      { id: 'm5', name: 'Dragon', side: 'black', folder_id: 'f2' },
      { id: 'm6', name: 'London System', side: 'white', folder_id: null },
      { id: 'm7', name: 'Caro-Kann Advance', side: 'black', folder_id: null },
    ],
  });
  return client;
}
