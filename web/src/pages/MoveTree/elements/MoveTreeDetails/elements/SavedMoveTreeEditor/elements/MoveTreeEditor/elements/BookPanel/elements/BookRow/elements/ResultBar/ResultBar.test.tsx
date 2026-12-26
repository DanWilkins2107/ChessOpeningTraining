import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { ResultBar } from './ResultBar';

const bar = () => screen.getByRole('img');

it('describes how the games ended', () => {
  render(<ResultBar move={{ san: 'e4', white: 100, draws: 20, black: 80 }} />);

  expect(bar()).toHaveAccessibleName('White 50%, draw 10%, black 40%');
});

it('labels a slice from 8%, and leaves a narrower one blank', () => {
  render(<ResultBar move={{ san: 'e4', white: 85, draws: 7, black: 8 }} />);

  expect([...bar().children].map((slice) => slice.textContent)).toEqual([
    '85%',
    '',
    '8%',
  ]);
});

it('sizes each slice by its games', () => {
  render(<ResultBar move={{ san: 'e4', white: 100, draws: 20, black: 80 }} />);

  const [white, draw, black] = bar().children;
  expect(white).toHaveStyle({ flexGrow: 100 });
  expect(draw).toHaveStyle({ flexGrow: 20 });
  expect(black).toHaveStyle({ flexGrow: 80 });
});

it('colours each slice by its result', () => {
  render(<ResultBar move={{ san: 'e4', white: 100, draws: 20, black: 80 }} />);

  expect([...bar().children].map((slice) => slice.className)).toEqual([
    'result-bar-white',
    'result-bar-draw',
    'result-bar-black',
  ]);
});
