import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { Side } from '../../../../../../../../../../../../shared/Side/Side';
import { SideSwitch } from './SideSwitch';

it('shows the side it is given', () => {
  // Given a switch on black
  render(<SideSwitch side={Side.Black} onChange={() => {}} />);

  // When it renders

  // Then it says black is played
  expect(
    screen.getByRole('button', { name: 'Playing Black, switch to White' }),
  ).toBeInTheDocument();
});

it('switches white to black', () => {
  // Given a switch on white
  const onChange = vi.fn();
  render(<SideSwitch side={Side.White} onChange={onChange} />);

  // When it is clicked
  fireEvent.click(screen.getByRole('button'));

  // Then it reports black
  expect(onChange).toHaveBeenCalledExactlyOnceWith(Side.Black);
});

it('switches black to white', () => {
  // Given a switch on black
  const onChange = vi.fn();
  render(<SideSwitch side={Side.Black} onChange={onChange} />);

  // When it is clicked
  fireEvent.click(screen.getByRole('button'));

  // Then it reports white
  expect(onChange).toHaveBeenCalledExactlyOnceWith(Side.White);
});

it('names the switch in a tooltip', () => {
  // Given a switch on white
  render(<SideSwitch side={Side.White} onChange={() => {}} />);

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
      <SideSwitch side={Side.White} onChange={() => {}} />
    </form>,
  );

  // When it is clicked
  fireEvent.click(screen.getByRole('button'));

  // Then the form isn't submitted
  expect(onSubmit).not.toHaveBeenCalled();
});

it('shows the pawn of the side played', () => {
  // Given a switch on black
  render(<SideSwitch side={Side.Black} onChange={() => {}} />);

  // When it renders

  // Then the black pawn is shown
  expect(screen.getByRole('img', { name: 'black pawn' })).toBeInTheDocument();
});

it('shows the pawn without a tile background', () => {
  // Given a switch on white
  const { container } = render(
    <SideSwitch side={Side.White} onChange={() => {}} />,
  );

  // When it renders

  // Then the pawn is bare, unlike a created move tree's tile
  expect(container.querySelector('.pawn-tile-bare')).toBeInTheDocument();
});
