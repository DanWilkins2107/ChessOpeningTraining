import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import type { MoveNode } from '../MoveNode/MoveNode';
import { move } from '../../tests-shared/moveNode';
import { deepSidelines } from '../../tests-shared/deepSidelines';
import { MoveList } from './MoveList';

// 1. e4 e5 (1... c5 2. Nf3) 2. Nf3
const TREE = [move('e4', move('e5', move('Nf3')), move('c5', move('Nf3')))];

const listedSans = () =>
  screen.getAllByRole('button').map((button) => button.textContent);

it('lists the main line and its sidelines in order', () => {
  render(
    <MoveList
      tree={TREE}
      line={[]}
      onGoToMove={() => {}}
      onEditComment={() => {}}
    />,
  );

  expect(listedSans()).toEqual(['e4', 'e5', 'c5', 'Nf3', 'Nf3']);
});

it('marks the current move', () => {
  render(
    <MoveList
      tree={TREE}
      line={['e4', 'c5', 'Nf3']}
      onGoToMove={() => {}}
      onEditComment={() => {}}
    />,
  );

  const current = screen
    .getAllByRole('button')
    .filter((button) => button.getAttribute('aria-current') === 'true');
  expect(current).toHaveLength(1);
  expect(current[0]).toHaveTextContent('Nf3');
  expect(current[0]!.closest('.move-list-variation')).not.toBeNull();
});

it('jumps to a move when it is clicked', () => {
  const onGoToMove = vi.fn();
  render(
    <MoveList
      tree={TREE}
      line={[]}
      onGoToMove={onGoToMove}
      onEditComment={() => {}}
    />,
  );

  fireEvent.click(screen.getByRole('button', { name: '1... c5' }));

  expect(onGoToMove).toHaveBeenCalledExactlyOnceWith(['e4', 'c5']);
});

it('names each move with its number and side', () => {
  render(
    <MoveList
      tree={TREE}
      line={[]}
      onGoToMove={() => {}}
      onEditComment={() => {}}
    />,
  );

  expect(
    screen
      .getAllByRole('button')
      .map((button) => button.getAttribute('aria-label')),
  ).toEqual(['1. e4', '1... e5', '1... c5', '2. Nf3', '2. Nf3']);
});

it('marks a missing white move with an ellipsis', () => {
  render(
    <MoveList
      tree={TREE}
      line={[]}
      onGoToMove={() => {}}
      onEditComment={() => {}}
    />,
  );

  const sideline = screen
    .getByRole('button', { name: '1... c5' })
    .closest('.move-list-row');
  expect(sideline).toHaveTextContent('1.…c5');
});

it('writes deep sidelines inline, in brackets', () => {
  render(
    <MoveList
      tree={deepSidelines}
      line={[]}
      onGoToMove={() => {}}
      onEditComment={() => {}}
    />,
  );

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
    <MoveList
      tree={TREE}
      line={['e4']}
      onGoToMove={() => {}}
      onEditComment={() => {}}
    />,
  );

  rerender(
    <MoveList
      tree={TREE}
      line={['e4', 'c5']}
      onGoToMove={() => {}}
      onEditComment={() => {}}
    />,
  );

  expect(scroll).toHaveBeenLastCalledWith({ block: 'nearest' });
  expect(scroll.mock.contexts.at(-1)).toHaveTextContent('c5');
});

it('scrolls the current move into view when the tree is reordered', () => {
  // mock-reason: jsdom doesn't lay pages out, so the call is all there is to see.
  const scroll = vi.spyOn(Element.prototype, 'scrollIntoView');
  const { rerender } = render(
    <MoveList
      tree={TREE}
      line={['e4', 'c5']}
      onGoToMove={() => {}}
      onEditComment={() => {}}
    />,
  );
  scroll.mockClear();

  const reordered = [
    move('e4', move('c5', move('Nf3')), move('e5', move('Nf3'))),
  ];
  rerender(
    <MoveList
      tree={reordered}
      line={['e4', 'c5']}
      onGoToMove={() => {}}
      onEditComment={() => {}}
    />,
  );

  expect(scroll).toHaveBeenCalledOnce();
  expect(scroll.mock.contexts[0]).toHaveTextContent('c5');
});

it('shows a comment under its move, breaking the row', () => {
  // Given 1. e4 {Best by test} e5
  const tree = [{ ...move('e4', move('e5')), comment: 'Best by test' }];

  // When it is listed
  render(
    <MoveList
      tree={tree}
      line={[]}
      onGoToMove={() => {}}
      onEditComment={() => {}}
    />,
  );

  // Then the comment comes between the two moves
  expect(listedSans()).toEqual(['e4', 'Best by test', 'e5']);
});

it('asks to edit the comment that is clicked', () => {
  // Given a comment in a sideline
  const onEditComment = vi.fn();
  const tree = [
    move('e4', move('e5'), { ...move('c5'), comment: 'The Sicilian' }),
  ];
  render(
    <MoveList
      tree={tree}
      line={[]}
      onGoToMove={() => {}}
      onEditComment={onEditComment}
    />,
  );

  // When it is clicked
  fireEvent.click(
    screen.getByRole('button', {
      name: 'Edit comment on 1... c5: The Sicilian',
    }),
  );

  // Then it asks for that move's comment
  expect(onEditComment).toHaveBeenCalledExactlyOnceWith(['e4', 'c5']);
});

it('turns comment buttons off while they cannot be edited', () => {
  render(
    <MoveList
      tree={[{ ...move('e4'), comment: 'Best by test' }]}
      line={[]}
      onGoToMove={() => {}}
    />,
  );

  expect(screen.getByRole('button', { name: /^Edit comment/ })).toHaveAttribute(
    'aria-disabled',
    'true',
  );
});

it('writes a comment in a deep sideline inline', () => {
  // Given a comment on 3. Nc3, four sidelines deep
  const tree = [
    move(
      'e4',
      move('e5'),
      move(
        'c5',
        move('Nf3'),
        move(
          'c3',
          move('d5'),
          move('Nf6', move('e5'), {
            ...move('Nc3', move('d5')),
            comment: 'Transposes',
          }),
        ),
      ),
    ),
  ];

  // When it is listed
  render(
    <MoveList
      tree={tree}
      line={[]}
      onGoToMove={() => {}}
      onEditComment={() => {}}
    />,
  );

  // Then it follows its move, and the next move is numbered again
  expect(document.querySelector('.move-list-inline')).toHaveTextContent(
    '3.Nc3Transposes3...d5',
  );
});

it('stays put while a comment is typed', () => {
  // mock-reason: jsdom doesn't lay pages out, so the call is all there is to see.
  const scroll = vi.spyOn(Element.prototype, 'scrollIntoView');

  // Given the current move, already scrolled to
  const { rerender } = render(
    <MoveList
      tree={[move('e4')]}
      line={['e4']}
      onGoToMove={() => {}}
      onEditComment={() => {}}
    />,
  );
  scroll.mockClear();

  // When its comment changes
  rerender(
    <MoveList
      tree={[{ ...move('e4'), comment: 'B' }]}
      line={['e4']}
      onGoToMove={() => {}}
      onEditComment={() => {}}
    />,
  );

  // Then nothing scrolls
  expect(scroll).not.toHaveBeenCalled();
});

it('writes only the deep sidelines inline', () => {
  render(
    <MoveList
      tree={deepSidelines}
      line={[]}
      onGoToMove={() => {}}
      onEditComment={() => {}}
    />,
  );

  const variationOf = (name: string) =>
    screen.getByRole('button', { name }).closest('.move-list-variation');
  expect(variationOf('1... c5')).not.toHaveClass('move-list-inline');
  expect(variationOf('3. Nc3')).toHaveClass('move-list-inline');
});

// 1. e4 e5 (1... c5 2. Nf3 (2. c3 d5 (2... Nf6 3. e5, then the sidelines)))
const withInlineSidelines = (...sidelines: MoveNode[]) => [
  move(
    'e4',
    move('e5'),
    move(
      'c5',
      move('Nf3'),
      move('c3', move('d5'), move('Nf6', move('e5'), ...sidelines)),
    ),
  ),
];

// A button swapped for another loses the keyboard focus.
it.each([
  {
    edit: 'the sideline before it is deleted',
    name: '1. c4',
    before: [move('e4'), move('d4'), move('c4')],
    after: [move('e4'), move('c4')],
  },
  {
    edit: 'the inline sideline before it is deleted',
    name: '3. d3',
    before: withInlineSidelines(move('Nc3'), move('d3')),
    after: withInlineSidelines(move('d3')),
  },
  {
    edit: 'a comment splits its row',
    name: '1. e4',
    before: [move('e4', move('e5'))],
    after: [{ ...move('e4', move('e5')), comment: 'Best by test' }],
  },
])("keeps a move's button when $edit", ({ name, before, after }) => {
  // Given a listed move
  const list = (tree: MoveNode[]) => (
    <MoveList
      tree={tree}
      line={[]}
      onGoToMove={() => {}}
      onEditComment={() => {}}
    />
  );
  const { rerender } = render(list(before));
  const button = screen.getByRole('button', { name });

  // When the tree around it is edited
  rerender(list(after));

  // Then it is still the same button
  expect(screen.getByRole('button', { name })).toBe(button);
});

it('lists plain text without a way to go to a move', () => {
  render(<MoveList tree={TREE} line={['e4', 'c5']} />);

  expect(screen.queryAllByRole('button')).toEqual([]);
  expect(document.querySelector('[aria-current]')).toHaveTextContent('c5');
});
