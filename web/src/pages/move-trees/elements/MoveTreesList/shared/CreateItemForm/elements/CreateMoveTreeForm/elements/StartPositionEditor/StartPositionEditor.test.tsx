import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { StartPositionEditor } from './StartPositionEditor';

function renderEditor(fen = '4k2r/8/8/8/8/8/8/R3K2R w Qk - 0 1') {
  const onChange = vi.fn();
  render(<StartPositionEditor fen={fen} side="black" onChange={onChange} />);
  return onChange;
}

it('changes the turn independently of board orientation and clears move history', () => {
  const change = renderEditor('4k2r/8/8/8/4P3/8/8/R3K2R b Qk e3 0 9');
  fireEvent.click(screen.getByLabelText('White moves next'));
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/4P3/8/8/R3K2R w Qk - 0 1');
});

it('offers castling only with the king and rook home and keeps FEN order', () => {
  const change = renderEditor();
  expect(screen.getByLabelText('Black queenside')).toBeDisabled();
  fireEvent.click(screen.getByLabelText('White kingside'));
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/8/8/8/R3K2R w KQk - 0 1');
});

it('writes a dash when the last right is unchecked', () => {
  const change = renderEditor('4k2r/8/8/8/8/8/8/4K3 b k - 0 1');
  fireEvent.click(screen.getByLabelText('Black kingside'));
  expect(change).toHaveBeenCalledWith('4k2r/8/8/8/8/8/8/4K3 b - - 0 1');
});
