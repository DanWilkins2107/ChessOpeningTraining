import type {
  PostgrestError,
  PostgrestSingleResponse,
} from '@supabase/supabase-js';
import { useMutation } from '@tanstack/react-query';

type SaveOptions<Variables, Saved> = {
  request: (
    variables: Variables,
  ) => PromiseLike<PostgrestSingleResponse<Saved>>;
  onSaved: (saved: Saved) => unknown;
  errorMessage: (error: PostgrestError) => string;
};

// Not for passwords: the mutation cache holds on to the variables.
export function useSave<Variables = void, Saved = null>({
  request,
  onSaved,
  errorMessage,
}: SaveOptions<Variables, Saved>) {
  const {
    mutate,
    isPending,
    error: saveError,
  } = useMutation<Saved, PostgrestError, Variables>({
    mutationFn: async (variables) => {
      const { data, error } = await request(variables);
      if (error) throw error;
      return data;
    },
    // Here, not on the mutate call, so it still runs if the form closes before
    // the save finishes.
    onSuccess: onSaved,
  });

  return {
    save: mutate,
    pending: isPending,
    error: saveError ? errorMessage(saveError) : undefined,
  };
}
