import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import type { Engine } from '../../shared/Engine/Engine';
import { buildEngine } from '../../shared/Engine/Engine.builder.test';
import { EnginePanel } from './EnginePanel';

const renderEnginePanel = (overrides: Partial<Engine> = {}) =>
  render(
    <EnginePanel
      fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
      engine={buildEngine(overrides)}
      onHoverLine={() => {}}
    />,
  );

const linesList = () => screen.queryByRole('list', { name: 'Best lines' });
const depth = () => screen.queryByText(/^Depth/);
const downloading = () => screen.queryByRole('progressbar');
const loading = () => screen.queryByRole('status');
const gameOver = () => screen.queryByText('No legal moves: the game is over.');

const settingsWith = (on: boolean) => ({ ...buildEngine().settings, on });

it('shows the score, depth and best lines while the engine is on', () => {
  renderEnginePanel();

  expect(screen.getByRole('switch')).toBeChecked();
  expect(screen.getAllByText('+0.34')).toHaveLength(2);
  expect(linesList()).toBeInTheDocument();
  expect(depth()).toHaveTextContent('Depth 12/30');
  expect(downloading()).not.toBeInTheDocument();
  expect(loading()).not.toBeInTheDocument();
  expect(gameOver()).not.toBeInTheDocument();
});

it('shows only the header while the engine is off', () => {
  renderEnginePanel({ settings: settingsWith(false), lines: [] });

  expect(screen.getByRole('switch')).not.toBeChecked();
  expect(screen.getByText('Stockfish 19')).toBeInTheDocument();
  expect(linesList()).not.toBeInTheDocument();
  expect(downloading()).not.toBeInTheDocument();
  expect(loading()).not.toBeInTheDocument();
  expect(depth()).not.toBeInTheDocument();
  expect(gameOver()).not.toBeInTheDocument();
});

it.each([true, false])('flips the engine when it is on: %s', (on) => {
  const changeSettings = vi.fn();
  renderEnginePanel({ settings: settingsWith(on), changeSettings });

  fireEvent.click(screen.getByRole('switch'));

  expect(changeSettings.mock.calls).toEqual([[{ on: !on }]]);
});

it('opens and closes the settings with the gear', () => {
  renderEnginePanel();
  const gear = screen.getByRole('button', { name: 'Engine settings' });
  const linesSetting = () => screen.queryByRole('group', { name: 'Lines' });
  expect(linesSetting()).not.toBeInTheDocument();

  fireEvent.click(gear);
  expect(gear).toHaveAttribute('aria-expanded', 'true');
  expect(linesSetting()).toBeInTheDocument();

  fireEvent.click(gear);
  expect(gear).toHaveAttribute('aria-expanded', 'false');
  expect(linesSetting()).not.toBeInTheDocument();
});

it('says so when the game is over', () => {
  renderEnginePanel({ searching: false, lines: [] });

  expect(gameOver()).toBeInTheDocument();
  expect(depth()).not.toBeInTheDocument();
});

it('says so when Stockfish fails', () => {
  renderEnginePanel({ failed: true, searching: false, lines: [] });

  expect(screen.getByRole('alert')).toHaveTextContent("Couldn't run Stockfish");
  expect(gameOver()).not.toBeInTheDocument();
});

it('shows download progress until the engine has loaded', () => {
  renderEnginePanel({ downloadPercent: 63, searching: true, lines: [] });

  expect(screen.getByText('63%')).toBeInTheDocument();
  expect(downloading()).toHaveAttribute('value', '63');
  expect(downloading()).toHaveAccessibleName('Downloading engine');
  expect(loading()).not.toBeInTheDocument();
  expect(gameOver()).not.toBeInTheDocument();
});

it('shows a skeleton while a loaded engine searches for the first line', () => {
  renderEnginePanel({ downloadPercent: null, searching: true, lines: [] });

  expect(loading()).toHaveAccessibleName('Loading the score');
  expect(downloading()).not.toBeInTheDocument();
  expect(gameOver()).not.toBeInTheDocument();
});
