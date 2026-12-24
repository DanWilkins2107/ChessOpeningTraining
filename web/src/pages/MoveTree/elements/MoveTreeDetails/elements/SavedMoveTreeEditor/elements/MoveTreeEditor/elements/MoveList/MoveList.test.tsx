import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { move } from '../../../../../../../../../../tests-shared/moveNode';
import { deepSidelines } from '../../../../../../../../tests-shared/deepSidelines';
import { MoveList } from './MoveList';

// 1. e4 e5 (1... c5 2. Nf3) 2. Nf3
const TREE = [move('e4', move('e5', move('Nf3')), move('c5', move('Nf3')))];

const listedSans = () =>
  screen.getAllByRole('button').map((button) => button.textContent);

it('lists the main line and its sidelines in order', () => {
  render(<MoveList tree={TREE} current={[]} onJump={() => {}} />);

  expect(listedSans()).toEqual(['e4', 'e5', 'c5', 'Nf3', 'Nf3']);
});

it('marks the current move', () => {
  render(
    <MoveList tree={TREE} current={['e4', 'c5', 'Nf3']} onJump={() => {}} />,
  );

  const current = screen
    .getAllByRole('button')
    .filter((button) => button.getAttribute('aria-current') === 'true');
  expect(current).toHaveLength(1);
  expect(current[0]).toHaveTextContent('Nf3');
  expect(current[0]!.closest('.move-list-variation')).not.toBeNull();
});

it('jumps to a move when it is clicked', () => {
  const onJump = vi.fn();
  render(<MoveList tree={TREE} current={[]} onJump={onJump} />);

  fireEvent.click(screen.getByRole('button', { name: '1... c5' }));

  expect(onJump).toHaveBeenCalledWith(['e4', 'c5']);
});

it('names each move with its number and side', () => {
  render(<MoveList tree={TREE} current={[]} onJump={() => {}} />);

  expect(
    screen
      .getAllByRole('button')
      .map((button) => button.getAttribute('aria-label')),
  ).toEqual(['1. e4', '1... e5', '1... c5', '2. Nf3', '2. Nf3']);
});

it('marks a missing white move with an ellipsis', () => {
  render(<MoveList tree={TREE} current={[]} onJump={() => {}} />);

  const sideline = screen
    .getByRole('button', { name: '1... c5' })
    .closest('.move-list-row');
  expect(sideline).toHaveTextContent('1.…c5');
});

it('writes deep sidelines inline, in brackets', () => {
  render(<MoveList tree={deepSidelines} current={[]} onJump={() => {}} />);

  const inline = document.querySelector('.move-list-inline');
  expect(inline).toHaveTextContent('3.Nc3d5(3...e64.Nf3)');
  expect(inline!.querySelector('.move-list-paren')).toHaveClass(
    'move-list-paren-open',
  );
});

it('scrolls the current move into view when it changes', () => {
  // mock-reason: jsdom doesn't lay pages out, so the call is all there is to see.
  const scroll = vi.spyOn(Element.prototype, 'scrollIntoView');
  const { rerender } = render(
    <MoveList tree={TREE} current={['e4']} onJump={() => {}} />,
  );

  rerender(<MoveList tree={TREE} current={['e4', 'c5']} onJump={() => {}} />);

  expect(scroll).toHaveBeenLastCalledWith({ block: 'nearest' });
  expect(scroll.mock.contexts.at(-1)).toHaveTextContent('c5');
});

it('scrolls the current move into view when the tree is reordered', () => {
  // mock-reason: jsdom doesn't lay pages out, so the call is all there is to see.
  const scroll = vi.spyOn(Element.prototype, 'scrollIntoView');
  const { rerender } = render(
    <MoveList tree={TREE} current={['e4', 'c5']} onJump={() => {}} />,
  );
  scroll.mockClear();

  const reordered = [
    move('e4', move('c5', move('Nf3')), move('e5', move('Nf3'))),
  ];
  rerender(
    <MoveList tree={reordered} current={['e4', 'c5']} onJump={() => {}} />,
  );

  expect(scroll).toHaveBeenCalledOnce();
  expect(scroll.mock.contexts[0]).toHaveTextContent('c5');
});
