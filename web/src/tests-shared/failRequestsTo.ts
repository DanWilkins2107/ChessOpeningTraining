import { vi } from 'vitest';

// Fails every request whose URL contains `path` with a 403, and sends the rest
// to the real server. Tests restore it with vi.restoreAllMocks.
export function failRequestsTo(path: string) {
  const realFetch = window.fetch;
  // mock-reason: the local server's RLS only lets a user read their own rows,
  // so it cannot be made to fail one request on demand.
  vi.spyOn(window, 'fetch').mockImplementation((input, init) =>
    String(input).includes(path)
      ? Promise.resolve(
          Response.json({ message: 'permission denied' }, { status: 403 }),
        )
      : realFetch(input, init),
  );
}
