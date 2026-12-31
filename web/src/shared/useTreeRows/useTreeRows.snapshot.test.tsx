import { render, renderHook, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { buildMoveTreeSummary } from '../MoveTreeSummary/MoveTreeSummary.builder.test';
import { useTreeRows } from './useTreeRows';

it('shows the batch count on the button', () => {
  const trees = Array.from({ length: 21 }, (_, index) =>
    buildMoveTreeSummary({ id: String(index) }),
  );
  const { result } = renderHook(() =>
    useTreeRows(trees, (tree) => <li key={tree.id}>{tree.name}</li>),
  );
  render(<ul>{result.current}</ul>);
  expect(screen.getByRole('button')).toMatchSnapshot();
});
