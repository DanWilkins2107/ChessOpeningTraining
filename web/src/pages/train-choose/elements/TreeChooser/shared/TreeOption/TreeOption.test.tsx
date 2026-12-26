import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { buildRepertoireMoveTree } from '../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { TreeOption } from './TreeOption';

const najdorfTree = buildRepertoireMoveTree({ id: 't1', name: 'Najdorf' });

it('toggles its move tree from anywhere on the row', () => {
  // Given a move tree that isn't chosen
  const onToggle = vi.fn();
  render(
    <TreeOption
      moveTree={najdorfTree}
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
      chosen={new Set(['t1'])}
      onToggle={() => {}}
    />,
  );

  // Then it is ticked
  expect(screen.getByRole('checkbox', { name: /Najdorf/ })).toBeChecked();
});
