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
      { id: 'f1', name: 'White', parent_id: null },
      { id: 'f2', name: 'Black', parent_id: null },
      { id: 'f3', name: 'Open Games', parent_id: 'f1' },
      { id: 'f4', name: 'Italian Game', parent_id: 'f3' },
      { id: 'f5', name: 'Sicilian Defence', parent_id: 'f2' },
      { id: 'f6', name: 'Side lines', parent_id: 'f2' },
      { id: 'f7', name: 'Two Knights Defence, Fried Liver and Traxler', parent_id: 'f4' },
    ],
    move_trees: [
      { id: 'm1', name: 'Giuoco Piano', side: 'white', folder_id: 'f4' },
      { id: 'm2', name: 'Evans Gambit', side: 'white', folder_id: 'f4' },
      { id: 'm8', name: 'Fried Liver Attack with 6.Nxf7 Kxf7', side: 'white', folder_id: 'f7' },
      { id: 'm3', name: 'Ruy Lopez', side: 'white', folder_id: 'f3' },
      { id: 'm4', name: 'Najdorf', side: 'black', folder_id: 'f5' },
      { id: 'm5', name: 'Dragon', side: 'black', folder_id: 'f5' },
      { id: 'm6', name: 'Caro-Kann Advance', side: 'black', folder_id: 'f2' },
      { id: 'm7', name: 'London System', side: 'white', folder_id: null },
    ],
  });
  return client;
}
