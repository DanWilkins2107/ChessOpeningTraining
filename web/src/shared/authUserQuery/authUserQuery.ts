import { queryOptions } from '@tanstack/react-query';
import { AUTH_USER_QUERY_KEY } from './authUserQuery.constants';
import { fetchAuthUser } from './elements/fetchAuthUser/fetchAuthUser';

export const authUserQuery = queryOptions({
  queryKey: AUTH_USER_QUERY_KEY,
  queryFn: fetchAuthUser,
  staleTime: Infinity,
});
