import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { RepertoireAction } from './RepertoireAction';

const actionBesideInput = (focus: boolean) => (
  <>
    <input aria-label="Other name" />
    <RepertoireAction
      label="New folder"
      expanded={false}
      focus={focus}
      onClick={() => {}}
    >
      +
    </RepertoireAction>
  </>
);

it('takes focus when its row closes and nothing else has it', () => {
  // Given a button, with focus nowhere
  const { rerender } = render(actionBesideInput(false));

  // When its row closes
  rerender(actionBesideInput(true));

  // Then it takes focus
  expect(screen.getByRole('button', { name: 'New folder' })).toHaveFocus();
});

it('leaves focus alone when its row closes while the user is typing elsewhere', () => {
  // Given a button, with focus in another field
  const { rerender } = render(actionBesideInput(false));
  const otherName = screen.getByLabelText('Other name');
  otherName.focus();

  // When its row closes
  rerender(actionBesideInput(true));

  // Then the other field keeps focus
  expect(otherName).toHaveFocus();
});
