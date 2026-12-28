import { createElement, type ReactNode } from 'react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';

// The editor uses `useBlocker` to stop navigation while edits are unsaved. React
// Router only allows that in a "data router": one made by a `create...Router`
// function, like the app's own, and not the `<MemoryRouter>` most tests use.
// Any path other than `/` is an empty page, for tests to navigate to.
export function withDataRouter(ui: ReactNode, state?: unknown) {
  const router = createMemoryRouter(
    [
      { path: '/', element: ui },
      { path: '*', element: null },
    ],
    { initialEntries: [{ pathname: '/', state }] },
  );
  return { router, element: createElement(RouterProvider, { router }) };
}
