import { expect, it } from 'vitest';
import { move } from '../../../../../../../../../../../../tests-shared/moveNode';
import { setMoveComment } from './setMoveComment';

it('comments on the move at the end of the line only', () => {
  // Given Nf3 played in two lines
  const tree = [move('e4', move('e5', move('Nf3')), move('c5', move('Nf3')))];

  // When one of them is commented on
  const found = setMoveComment(tree, ['e4', 'c5', 'Nf3'], 'Open Sicilian next');

  // Then the other is left alone
  expect(found).toEqual([
    move(
      'e4',
      move('e5', move('Nf3')),
      move('c5', { ...move('Nf3'), comment: 'Open Sicilian next' }),
    ),
  ]);
});

it('keeps the moves after the one commented on', () => {
  // Given 1. e4 e5
  const tree = [move('e4', move('e5'))];

  // When e4 is commented on
  const found = setMoveComment(tree, ['e4'], 'Best by test');

  // Then e5 still follows it
  expect(found).toEqual([
    { ...move('e4', move('e5')), comment: 'Best by test' },
  ]);
});

it.each(['', ' \n '])('removes the comment when the text is %j', (text) => {
  // Given a commented move
  const tree = [{ ...move('e4'), comment: 'Best by test' }];

  // When its comment is blanked
  const [found] = setMoveComment(tree, ['e4'], text);

  // Then it has no comment
  expect(found!.comment).toBeUndefined();
});
