import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { ToggleSwitch } from './ToggleSwitch';

it.each([true, false])('flips from its label when it is on: %s', (on) => {
  // Given a switch with a visible label
  const onChange = vi.fn();
  render(
    <>
      <label htmlFor="hints">Hints</label>
      <ToggleSwitch id="hints" checked={on} onChange={onChange} />
    </>,
  );

  // When its label is clicked
  fireEvent.click(screen.getByText('Hints'));

  // Then it asks for the other value
  expect(onChange.mock.calls).toEqual([[!on]]);
});
