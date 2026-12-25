import { expect, it } from 'vitest';
import { askedMoves } from './askedMoves';
import { move, rated } from '../../tests-shared/moveNode';

it("asks for the player's moves with their confidences", () => {
  // Given a line rated on every ply but the last
  const tree = [rated(3, 'e4', rated(1, 'e5', move('Nf3')))];

  // When white's asked moves are read
  const asked = askedMoves('white', tree, ['e4', 'e5', 'Nf3']);

  // Then they are 1.e4 and the unrated 2.Nf3
  expect(asked).toEqual([
    { path: ['e4'], confidence: 3 },
    { path: ['e4', 'e5', 'Nf3'], confidence: 0 },
  ]);
});

it('leaves out moves with alternatives', () => {
  // Given white can play 2.Nf3 or 2.Bc4, then has one move
  const tree = [
    move('e4', move('e5', move('Bc4'), move('Nf3', move('d6', move('d4'))))),
  ];

  // When white's asked moves along the 2.Nf3 line are read
  const asked = askedMoves('white', tree, ['e4', 'e5', 'Nf3', 'd6', 'd4']);

  // Then 2.Nf3 is not one of them
  expect(asked.map(({ path }) => path.at(-1))).toEqual(['e4', 'd4']);
});

it('counts a move missing from the tree as 0', () => {
  // Given a black tree with two replies to 1.e4, neither of them 1...e6
  const tree = [move('e4', rated(5, 'e5'), rated(5, 'c5'))];

  // When black's asked moves along 1.e4 e6 are read
  const asked = askedMoves('black', tree, ['e4', 'e6']);

  // Then 1...e6 is asked at 0
  expect(asked).toEqual([{ path: ['e4', 'e6'], confidence: 0 }]);
});
