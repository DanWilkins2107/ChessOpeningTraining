import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { move } from '../../../../../../../../../../tests-shared/moveNode';
import { deepSidelines } from '../../../../../../../../tests-shared/deepSidelines';
import {
  editorState,
  heldEditorState,
} from '../../../../../../../../tests-shared/editorState';
import { MoveList } from './MoveList';

// 1. e4 e5 (1... c5 2. Nf3) 2. Nf3
const TREE = [move('e4', move('e5', move('Nf3')), move('c5', move('Nf3')))];

const listedSans = () =>
  screen.getAllByRole('button').map((button) => button.textContent);

it('lists the main line and its sidelines in order', () => {
  render(
    <MoveList
      state={editorState(TREE, [])}
      setState={() => {}}
      onEditComment={() => {}}
    />,
  );

  expect(listedSans()).toEqual(['e4', 'e5', 'c5', 'Nf3', 'Nf3']);
});

it('marks the current move', () => {
  render(
    <MoveList
      state={editorState(TREE, ['e4', 'c5', 'Nf3'])}
      setState={() => {}}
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
  const { held, setState } = heldEditorState(editorState(TREE, []));
  render(
    <MoveList
      state={held.state}
      setState={setState}
      onEditComment={() => {}}
    />,
  );

  fireEvent.click(screen.getByRole('button', { name: '1... c5' }));

  expect(held.state).toEqual(editorState(TREE, ['e4', 'c5']));
});

it('names each move with its number and side', () => {
  render(
    <MoveList
      state={editorState(TREE, [])}
      setState={() => {}}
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
      state={editorState(TREE, [])}
      setState={() => {}}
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
      state={editorState(deepSidelines, [])}
      setState={() => {}}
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
      state={editorState(TREE, ['e4'])}
      setState={() => {}}
      onEditComment={() => {}}
    />,
  );

  rerender(
    <MoveList
      state={editorState(TREE, ['e4', 'c5'])}
      setState={() => {}}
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
      state={editorState(TREE, ['e4', 'c5'])}
      setState={() => {}}
      onEditComment={() => {}}
    />,
  );
  scroll.mockClear();

  const reordered = [
    move('e4', move('c5', move('Nf3')), move('e5', move('Nf3'))),
  ];
  rerender(
    <MoveList
      state={editorState(reordered, ['e4', 'c5'])}
      setState={() => {}}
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
      state={editorState(tree, [])}
      setState={() => {}}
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
      state={editorState(tree, [])}
      setState={() => {}}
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
      state={editorState(tree, [])}
      setState={() => {}}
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
      state={editorState([move('e4')], ['e4'])}
      setState={() => {}}
      onEditComment={() => {}}
    />,
  );
  scroll.mockClear();

  // When its comment changes
  rerender(
    <MoveList
      state={editorState([{ ...move('e4'), comment: 'B' }], ['e4'])}
      setState={() => {}}
      onEditComment={() => {}}
    />,
  );

  // Then nothing scrolls
  expect(scroll).not.toHaveBeenCalled();
});
