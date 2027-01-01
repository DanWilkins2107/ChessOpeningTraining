import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { buildMoveTreeSummary } from '../../../../../../shared/MoveTreeSummary/MoveTreeSummary.builder.test';
import { TreeOption } from './TreeOption';

const najdorfTree = buildMoveTreeSummary({ id: 't1', name: 'Najdorf' });

it('toggles its move tree from anywhere on the row', () => {
  // Given a move tree that isn't chosen
  const onToggle = vi.fn();
  render(
    <TreeOption
      moveTree={najdorfTree}
      learnedPercents={new Map()}
      chosen={new Set()}
      onToggle={onToggle}
    />,
  );
  expect(screen.getByRole('checkbox', { name: /Najdorf/ })).not.toBeChecked();

  // When its name is clicked
  fireEvent.click(screen.getByText('Najdorf'));

  // Then it asks to toggle that tree
  expect(onToggle).toHaveBeenCalledExactlyOnceWith([najdorfTree]);
});

it('is ticked while chosen', () => {
  // Given a chosen move tree
  // When its row renders
  render(
    <TreeOption
      moveTree={najdorfTree}
      learnedPercents={new Map()}
      chosen={new Set(['t1'])}
      onToggle={() => {}}
    />,
  );

  // Then it is ticked
  expect(screen.getByRole('checkbox', { name: /Najdorf/ })).toBeChecked();
});

it.each([
  ['its percent', new Map([['t1', 46]]), 'Najdorf46% learned'],
  ['that it has no moves', new Map([['t1', null]]), 'NajdorfNo moves'],
  ['only its name before its moves load', new Map(), 'Najdorf'],
])('shows %s', (_, learnedPercents, text) => {
  // Given what is known of how well the tree is learned
  // When its row renders
  render(
    <TreeOption
      moveTree={najdorfTree}
      learnedPercents={learnedPercents}
      chosen={new Set()}
      onToggle={() => {}}
    />,
  );

  // Then the row says so
  expect(screen.getByRole('listitem').textContent).toBe(text);
});
