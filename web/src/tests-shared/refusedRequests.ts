import { vi } from 'vitest';

// Answers requests whose URL contains path with a 403, and sends the rest for
// real.
export function refuseRequestsTo(path: string) {
  const realFetch = window.fetch;
  // mock-reason: RLS only lets users read their own rows, so the local server
  // cannot be made to refuse a read on demand.
  vi.spyOn(window, 'fetch').mockImplementation((input, init) =>
    String(input).includes(path)
      ? Promise.resolve(
          Response.json({ message: 'permission denied' }, { status: 403 }),
        )
      : realFetch(input, init),
  );
}
