import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Tabs } from './Tabs';

const TABS = [
  { label: 'Moves', content: 'No moves yet.' },
  { label: 'Engine', content: 'Engine is off.' },
  { label: 'Book', content: 'No book moves.' },
];

const renderTabs = () => render(<Tabs label="Panel" tabs={TABS} />);

const tab = (name: string) => screen.getByRole('tab', { name });

const pressOn = (name: string, key: string) => {
  fireEvent.keyDown(tab(name), { key });
};

it('names its tablist', () => {
  // Given tabs labelled "Panel"
  renderTabs();

  // When they render

  // Then the tablist carries that name
  expect(screen.getByRole('tablist', { name: 'Panel' })).toBeInTheDocument();
});

it('opens on the first tab with only its panel shown', () => {
  // Given three tabs
  renderTabs();

  // When they render

  // Then the first is selected, the only tab stop, and its panel alone shows
  expect(tab('Moves')).toHaveAttribute('aria-selected', 'true');
  expect(tab('Moves')).toHaveAttribute('tabindex', '0');
  expect(tab('Engine')).toHaveAttribute('aria-selected', 'false');
  expect(tab('Engine')).toHaveAttribute('tabindex', '-1');
  expect(screen.getByRole('tabpanel')).toHaveTextContent('No moves yet.');
});

it('ties each panel to its tab', () => {
  // Given three tabs
  renderTabs();

  // When they render
  const panel = screen.getByRole('tabpanel', { name: 'Moves' });

  // Then the tab controls the panel the tab names
  expect(tab('Moves')).toHaveAttribute('aria-controls', panel.id);
});

it('shows the panel of a clicked tab', () => {
  // Given three tabs
  renderTabs();

  // When the second is clicked
  fireEvent.click(tab('Engine'));

  // Then it is selected and its panel shows
  expect(tab('Engine')).toHaveAttribute('aria-selected', 'true');
  expect(tab('Engine')).toHaveAttribute('tabindex', '0');
  expect(tab('Moves')).toHaveAttribute('tabindex', '-1');
  expect(screen.getByRole('tabpanel')).toHaveTextContent('Engine is off.');
});

it.each([
  ['ArrowRight', 'Moves', 'Engine'],
  ['ArrowRight', 'Book', 'Moves'],
  ['ArrowLeft', 'Engine', 'Moves'],
  ['ArrowLeft', 'Moves', 'Book'],
  ['Home', 'Book', 'Moves'],
  ['End', 'Moves', 'Book'],
])('%s from %s selects and focuses %s', (key, from, to) => {
  // Given tabs on the "from" tab
  renderTabs();
  fireEvent.click(tab(from));

  // When the key is pressed
  pressOn(from, key);

  // Then the target tab is selected and focused
  expect(tab(to)).toHaveAttribute('aria-selected', 'true');
  expect(tab(to)).toHaveFocus();
  expect(screen.getByRole('tabpanel', { name: to })).toBeVisible();
});

it('ignores other keys', () => {
  // Given tabs on the first tab
  renderTabs();

  // When a key that moves nothing is pressed
  const unhandled = fireEvent.keyDown(tab('Moves'), { key: 'a' });

  // Then the selection stays and the key's default runs
  expect(tab('Moves')).toHaveAttribute('aria-selected', 'true');
  expect(unhandled).toBe(true);
});

it('stops the page scrolling on a handled key', () => {
  // Given tabs on the first tab
  renderTabs();

  // When an arrow key is pressed
  const unhandled = fireEvent.keyDown(tab('Moves'), { key: 'ArrowRight' });

  // Then its default action is prevented
  expect(unhandled).toBe(false);
});
