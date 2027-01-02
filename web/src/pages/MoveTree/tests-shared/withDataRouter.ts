import { createElement, type ReactNode } from 'react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';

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
