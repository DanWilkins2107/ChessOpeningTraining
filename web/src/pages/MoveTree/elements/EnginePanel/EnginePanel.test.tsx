import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import type { Engine } from '../Engine/Engine';
import { buildEngine } from '../Engine/Engine.builder.test';
import { EnginePanel } from './EnginePanel';

const renderPanel = (overrides: Partial<Engine> = {}) =>
  render(
    <EnginePanel
      fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      engine={buildEngine(overrides)}
      onHoverLine={() => {}}
    />,
  );

const engineSwitch = () => screen.getByRole('switch', { name: 'Engine' });
const bestLines = () => screen.queryByRole('list', { name: 'Best lines' });
const gameOver = () => screen.queryByText('No legal moves: the game is over.');
const linesSetting = () => screen.queryByRole('group', { name: 'Lines' });

const settingsWith = (on: boolean) => ({ ...buildEngine().settings, on });

it('shows the depth and best lines while the engine is on', () => {
  renderPanel();

  expect(engineSwitch()).toBeChecked();
  expect(screen.getByText(/^Depth/)).toHaveTextContent('Depth 12/30');
  expect(bestLines()).toBeInTheDocument();
  expect(gameOver()).not.toBeInTheDocument();
});

it('shows only the header while the engine is off', () => {
  renderPanel({ settings: settingsWith(false), lines: [] });

  expect(engineSwitch()).not.toBeChecked();
  expect(screen.getByText('Stockfish 17.1')).toBeInTheDocument();
  expect(screen.queryByText(/^Depth/)).not.toBeInTheDocument();
  expect(bestLines()).not.toBeInTheDocument();
  expect(gameOver()).not.toBeInTheDocument();
});

it.each([true, false])('flips the engine when it is on: %s', (on) => {
  const changeSettings = vi.fn();
  renderPanel({ settings: settingsWith(on), changeSettings });

  fireEvent.click(engineSwitch());

  expect(changeSettings.mock.calls).toEqual([[{ on: !on }]]);
});

it('opens and closes the settings with the gear', () => {
  renderPanel();
  const gear = screen.getByRole('button', { name: 'Engine settings' });
  expect(linesSetting()).not.toBeInTheDocument();

  fireEvent.click(gear);
  expect(gear).toHaveAttribute('aria-expanded', 'true');
  expect(linesSetting()).toBeInTheDocument();

  fireEvent.click(gear);
  expect(gear).toHaveAttribute('aria-expanded', 'false');
  expect(linesSetting()).not.toBeInTheDocument();
});

it('says so when the game is over', () => {
  renderPanel({ searching: false, lines: [] });

  expect(gameOver()).toBeInTheDocument();
  expect(bestLines()).not.toBeInTheDocument();
});

it('does not call the game over while searching for the first line', () => {
  renderPanel({ searching: true, lines: [] });

  expect(gameOver()).not.toBeInTheDocument();
});
