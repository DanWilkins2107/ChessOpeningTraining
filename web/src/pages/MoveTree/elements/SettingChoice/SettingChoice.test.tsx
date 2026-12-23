import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { SettingChoice } from './SettingChoice';

it('names the group and checks the current option', () => {
  render(
    <SettingChoice
      label="Memory"
      options={[16, 64]}
      value={64}
      format={(mb) => `${mb} MB`}
      onChange={() => {}}
    />,
  );

  expect(
    screen.getByRole('radiogroup', { name: 'Memory' }),
  ).toBeInTheDocument();
  expect(screen.getByRole('radio', { name: '64 MB' })).toBeChecked();
  expect(screen.getByRole('radio', { name: '16 MB' })).not.toBeChecked();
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

  fireEvent.click(screen.getByRole('radio', { name: '2' }));

  expect(onChange.mock.calls).toEqual([[2]]);
});
