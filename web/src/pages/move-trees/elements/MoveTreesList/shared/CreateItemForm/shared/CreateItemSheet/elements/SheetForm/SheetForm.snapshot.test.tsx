import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SheetForm } from './SheetForm';

describe('SheetForm', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <SheetForm
        name="Jobava"
        pending={false}
        error="Couldn't create your folder, try again"
        onNameChange={() => {}}
        onSubmit={() => {}}
        onCancel={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
