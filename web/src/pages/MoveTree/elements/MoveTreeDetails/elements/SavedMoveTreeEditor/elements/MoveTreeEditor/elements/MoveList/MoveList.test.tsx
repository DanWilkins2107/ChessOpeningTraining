import { fireEvent, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { expect, it, vi } from 'vitest';
import type { MoveNode } from '../../../../../../../../../../shared/MoveNode/MoveNode';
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

// Puts one move 70 past the bottom of a
// panel 100 tall, and the rest at its top. Each scroll to that move adds 70.
const renderInPanel = (sanBelow: string, list: ReactNode) => {
  // mock-reason: jsdom doesn't lay pages out.
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: HTMLElement) {
      if (this.getAttribute('role') === 'tabpanel')
        return new DOMRect(0, 0, 300, 100);
      return new DOMRect(0, this.textContent === sanBelow ? 150 : 0, 50, 20);
    },
  );
  const inPanel = (children: ReactNode) => (
    <div role="tabpanel">{children}</div>
  );
  const { rerender } = render(inPanel(list));
  return {
    panel: screen.getByRole('tabpanel'),
    rerender: (next: ReactNode) => rerender(inPanel(next)),
  };
};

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
  const { panel, rerender } = renderInPanel(
    'c5',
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

  expect(panel.scrollTop).toBe(70);
});

it('scrolls the current move into view when the tree is reordered', () => {
  const { panel, rerender } = renderInPanel(
    'c5',
    <MoveList
      state={editorState(TREE, ['e4', 'c5'])}
      setState={() => {}}
      onEditComment={() => {}}
    />,
  );
  panel.scrollTop = 0;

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

  expect(panel.scrollTop).toBe(70);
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

it('turns comment buttons off while they cannot be edited', () => {
  render(
    <MoveList
      state={editorState([{ ...move('e4'), comment: 'Best by test' }], [])}
      setState={() => {}}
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
  // Given the current move, already scrolled to
  const { panel, rerender } = renderInPanel(
    'e4',
    <MoveList
      state={editorState([move('e4')], ['e4'])}
      setState={() => {}}
      onEditComment={() => {}}
    />,
  );
  panel.scrollTop = 0;

  // When its comment changes
  rerender(
    <MoveList
      state={editorState([{ ...move('e4'), comment: 'B' }], ['e4'])}
      setState={() => {}}
      onEditComment={() => {}}
    />,
  );

  // Then nothing scrolls
  expect(panel.scrollTop).toBe(0);
});

it('writes only the deep sidelines inline', () => {
  render(
    <MoveList
      state={editorState(deepSidelines, [])}
      setState={() => {}}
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
      state={editorState(tree, [])}
      setState={() => {}}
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

it('steps without reading the tree again and uses the latest click handlers', () => {
  let reads = 0;
  const tree = [
    {
      san: 'e4',
      comment: 'Centre',
      get children() {
        reads++;
        return TREE[0].children;
      },
    },
  ];
  const { rerender } = render(
    <MoveList
      state={editorState(tree, ['e4'])}
      setState={() => {}}
      onEditComment={() => {}}
    />,
  );
  const initialReads = reads;
  const setState = vi.fn();
  const edit = vi.fn();

  rerender(
    <MoveList
      state={editorState(tree, ['e4', 'c5'])}
      setState={setState}
      onEditComment={edit}
    />,
  );

  expect(reads).toBe(initialReads);
  expect(screen.getByRole('button', { current: true })).toHaveTextContent('c5');
  fireEvent.click(screen.getByRole('button', { name: '1. e4' }));
  expect(setState).toHaveBeenCalledOnce();
  fireEvent.click(screen.getByRole('button', { name: /Edit comment/ }));
  expect(edit).toHaveBeenCalledWith(['e4']);
});

it('keeps the selection when a comment splits the row and skips untouched variations', () => {
  let reads = 0;
  const side = {
    san: 'd4',
    children: [move('d5')],
    get comment() {
      reads++;
      return 'Queen pawn';
    },
  };
  const list = (comment?: string) => (
    <MoveList
      state={editorState(
        [{ ...move('e4', move('e5')), comment }, side],
        ['e4', 'e5'],
      )}
      setState={() => {}}
    />
  );
  const { rerender } = render(list());
  const initialReads = reads;

  rerender(list('Centre'));

  expect(reads).toBe(initialReads);
  expect(screen.getByRole('button', { current: true })).toHaveTextContent('e5');
  expect(screen.getByText('Centre')).toBeInTheDocument();
});

it('disables a cached comment when editing locks', () => {
  const state = editorState([{ ...move('e4'), comment: 'Centre' }], []);
  const { rerender } = render(
    <MoveList state={state} setState={() => {}} onEditComment={() => {}} />,
  );
  rerender(<MoveList state={state} setState={() => {}} />);
  expect(screen.getByRole('button', { name: /Edit comment/ })).toHaveAttribute(
    'aria-disabled',
    'true',
  );
});
