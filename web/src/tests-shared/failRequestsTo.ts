import { vi } from 'vitest';

export function failRequestsTo(path: string, method?: 'GET' | 'POST') {
  const realFetch = window.fetch;
  // mock-reason: the local server cannot be made to fail one request on demand.
  // Only matching requests are failed; everything else is real.
  vi.spyOn(window, 'fetch').mockImplementation((input, init) =>
    String(input).includes(path) && (!method || init?.method === method)
      ? Promise.resolve(
          Response.json({ message: 'Server down' }, { status: 500 }),
        )
      : realFetch(input, init),
  );
}
