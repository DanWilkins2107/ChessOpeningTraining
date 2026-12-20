import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { SideSwitch } from './SideSwitch';

it('shows the side it is given', () => {
  // Given a switch on black
  render(<SideSwitch side="black" onChange={() => {}} />);

  // When it renders

  // Then it says black is played
  expect(
    screen.getByRole('button', { name: 'Playing Black, switch to White' }),
  ).toBeInTheDocument();
});

it('switches white to black', () => {
  // Given a switch on white
  const onChange = vi.fn();
  render(<SideSwitch side="white" onChange={onChange} />);

  // When it is clicked
  fireEvent.click(screen.getByRole('button'));

  // Then it reports black
  expect(onChange).toHaveBeenCalledExactlyOnceWith('black');
});

it('switches black to white', () => {
  // Given a switch on black
  const onChange = vi.fn();
  render(<SideSwitch side="black" onChange={onChange} />);

  // When it is clicked
  fireEvent.click(screen.getByRole('button'));

  // Then it reports white
  expect(onChange).toHaveBeenCalledExactlyOnceWith('white');
});

it('names the switch in a tooltip', () => {
  // Given a switch on white
  render(<SideSwitch side="white" onChange={() => {}} />);

  // When it renders

  // Then the tooltip says what clicking does
  expect(screen.getByRole('button')).toHaveAttribute(
    'title',
    'Playing White, switch to Black',
  );
});

it('does not submit its form', () => {
  // Given a switch inside a form
  const onSubmit = vi.fn((event: { preventDefault: () => void }) =>
    event.preventDefault(),
  );
  render(
    <form onSubmit={onSubmit}>
      <SideSwitch side="white" onChange={() => {}} />
    </form>,
  );

  // When it is clicked
  fireEvent.click(screen.getByRole('button'));

  // Then the form isn't submitted
  expect(onSubmit).not.toHaveBeenCalled();
});
