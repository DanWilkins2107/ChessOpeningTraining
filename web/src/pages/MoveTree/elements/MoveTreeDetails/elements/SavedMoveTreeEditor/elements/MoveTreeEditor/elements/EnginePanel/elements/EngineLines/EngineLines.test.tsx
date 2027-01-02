import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { buildEngine } from '../../../../shared/Engine/Engine.builder.test';
import type { EngineLine } from '../../../../shared/EngineLine/EngineLine';
import { EngineLines } from './EngineLines';

const renderLines = () => {
  const onHoverLine = vi.fn();
  const engineLines = (lines: EngineLine[]) => (
    <EngineLines
      fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      lines={lines}
      onHoverLine={onHoverLine}
    />
  );
  const { rerender, unmount } = render(engineLines(buildEngine().lines));
  return {
    onHoverLine,
    updateLines: (lines: EngineLine[]) => rerender(engineLines(lines)),
    unmount,
  };
};

it('lists each line with its score and numbered moves', () => {
  renderLines();

  const [first, second] = screen.getAllByRole('listitem');
  expect(first).toHaveTextContent('+0.341. e4 e5 2. Nf3');
  expect(second).toHaveTextContent('-0.081. d4 d5');
});

it('reports the line hovered, and when none is', () => {
  const { onHoverLine } = renderLines();

  fireEvent.mouseEnter(screen.getAllByRole('listitem')[1]);
  expect(onHoverLine).toHaveBeenLastCalledWith(1);

  fireEvent.mouseLeave(screen.getByRole('list', { name: 'Best lines' }));
  expect(onHoverLine).toHaveBeenLastCalledWith(undefined);
});

it('reports no line hovered once the list is gone', () => {
  const { onHoverLine, unmount } = renderLines();
  fireEvent.mouseEnter(screen.getAllByRole('listitem')[1]);

  unmount();

  expect(onHoverLine).toHaveBeenLastCalledWith(undefined);
});

it('keeps the line hovered when the engine updates its lines', () => {
  const { onHoverLine, updateLines } = renderLines();
  fireEvent.mouseEnter(screen.getAllByRole('listitem')[1]);

  updateLines(
    buildEngine().lines.map((line) => ({
      ...line,
      moves: line.moves.slice(0, 1),
    })),
  );

  expect(screen.getAllByRole('listitem')[1]).toHaveTextContent('-0.081. d4');
  expect(onHoverLine).toHaveBeenLastCalledWith(1);
});
