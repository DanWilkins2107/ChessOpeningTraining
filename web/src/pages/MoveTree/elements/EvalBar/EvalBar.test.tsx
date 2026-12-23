import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { EvalBar } from './EvalBar';

const evalBar = () => screen.getByRole('meter', { name: 'Evaluation' });

it('fills with white by how far ahead white is', () => {
  render(<EvalBar score={{ centipawns: 100 }} orientation="white" />);

  expect(evalBar()).toHaveAttribute('aria-valuenow', '60');
  expect(evalBar()).toHaveAttribute('aria-valuetext', '+1.00');
  expect(evalBar()).not.toHaveClass('eval-bar-flipped');
});

it.each([
  [{ centipawns: 120 }, '1.20', 'eval-bar-score-white'],
  [{ centipawns: -120 }, '1.20', 'eval-bar-score-black'],
  [{ mate: -3 }, 'M3', 'eval-bar-score-black'],
])('writes %o unsigned at the end of whoever leads', (score, text, end) => {
  render(<EvalBar score={score} orientation="white" />);

  expect(screen.getByText(text)).toHaveClass(end);
});

it("flips with black's side of the board", () => {
  render(<EvalBar score={{ centipawns: 100 }} orientation="black" />);

  expect(evalBar()).toHaveClass('eval-bar-flipped');
});

it('sits level with nothing written when there is no score', () => {
  render(<EvalBar orientation="white" />);

  expect(evalBar()).toHaveAttribute('aria-valuenow', '50');
  expect(evalBar().textContent).toBe('');
});
