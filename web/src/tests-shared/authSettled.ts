import { act } from '@testing-library/react';
import { supabase } from '../supabase';

export const authSettled = () =>
  act(
    () =>
      new Promise<void>((resolve) => {
        const { data } = supabase.auth.onAuthStateChange((event) => {
          if (event !== 'INITIAL_SESSION') return;
          data.subscription.unsubscribe();
          setTimeout(resolve);
        });
      }),
  );
