import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { SettingChoice } from './SettingChoice';

it('names the group and presses the current option', () => {
  render(
    <SettingChoice
      label="Memory"
      options={[16, 64]}
      value={64}
      format={(mb) => `${mb} MB`}
      onChange={() => {}}
    />,
  );

  expect(screen.getByRole('group', { name: 'Memory' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: '64 MB' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  expect(screen.getByRole('button', { name: '16 MB' })).toHaveAttribute(
    'aria-pressed',
    'false',
  );
});

it('reports the option chosen', () => {
  const onChange = vi.fn();
  render(
    <SettingChoice
      label="Lines"
      options={[1, 2]}
      value={1}
      onChange={onChange}
    />,
  );

  fireEvent.click(screen.getByRole('button', { name: '2' }));

  expect(onChange.mock.calls).toEqual([[2]]);
});
