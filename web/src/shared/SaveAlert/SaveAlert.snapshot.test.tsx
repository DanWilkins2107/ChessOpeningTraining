import { render } from '@testing-library/react';
import { expect, it } from 'vitest';
import { SaveAlert } from './SaveAlert';

it('shows its icon, text and actions', () => {
  const { container } = render(
    <SaveAlert
      Icon={({ className }) => <svg className={className} />}
      heading="Heading"
      message="Message"
    >
      <button type="button">Action</button>
    </SaveAlert>,
  );
  expect(container).toMatchSnapshot();
});
