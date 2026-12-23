import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import type { Engine } from '../Engine/Engine';
import { buildEngine } from '../Engine/Engine.builder.test';
import { EnginePanel } from './EnginePanel';

const renderPanel = (overrides: Partial<Engine> = {}) =>
  render(<EnginePanel engine={buildEngine(overrides)} />);

const engineSwitch = () => screen.getByRole('switch', { name: 'Engine' });
const depth = () => screen.queryByText(/^Depth/);
const gameOver = () => screen.queryByText('No legal moves: the game is over.');

const settingsWith = (on: boolean) => ({ ...buildEngine().settings, on });

it('shows the best score and the depth while the engine is on', () => {
  renderPanel();

  expect(engineSwitch()).toBeChecked();
  expect(screen.getByText('+0.34')).toBeInTheDocument();
  expect(depth()).toHaveTextContent('Depth 12/30');
  expect(gameOver()).not.toBeInTheDocument();
});

it('shows only the header while the engine is off', () => {
  renderPanel({ settings: settingsWith(false), lines: [] });

  expect(engineSwitch()).not.toBeChecked();
  expect(screen.getByText('Stockfish 17.1')).toBeInTheDocument();
  expect(depth()).not.toBeInTheDocument();
  expect(gameOver()).not.toBeInTheDocument();
});

it.each([true, false])('flips the engine when it is on: %s', (on) => {
  const changeSettings = vi.fn();
  renderPanel({ settings: settingsWith(on), changeSettings });

  fireEvent.click(engineSwitch());

  expect(changeSettings.mock.calls).toEqual([[{ on: !on }]]);
});

it('says so when the game is over', () => {
  renderPanel({ searching: false, lines: [] });

  expect(gameOver()).toBeInTheDocument();
  expect(depth()).not.toBeInTheDocument();
});

it('does not call the game over while searching for the first line', () => {
  renderPanel({ searching: true, lines: [] });

  expect(gameOver()).not.toBeInTheDocument();
});
