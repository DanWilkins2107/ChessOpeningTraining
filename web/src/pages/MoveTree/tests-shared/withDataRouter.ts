import { createElement, type ReactNode } from 'react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';

// The editor stops navigation while edits are unsaved, which only works inside
// a data router. Any other path is an empty page.
export function withDataRouter(ui: ReactNode) {
  const router = createMemoryRouter([
    { path: '/', element: ui },
    { path: '*', element: null },
  ]);
  return { router, element: createElement(RouterProvider, { router }) };
}
