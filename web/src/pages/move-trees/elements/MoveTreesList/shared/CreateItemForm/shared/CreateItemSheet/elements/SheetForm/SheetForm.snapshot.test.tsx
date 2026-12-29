import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SheetForm } from './SheetForm';

describe('SheetForm', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <SheetForm
        heading={<h2>New folder</h2>}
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

  it('matches snapshot with a board', () => {
    const { container } = render(
      <SheetForm
        heading={<h2>New move tree</h2>}
        name="Jobava"
        pending={false}
        createLabel="Create tree"
        board="Board"
        onNameChange={() => {}}
        onSubmit={() => {}}
        onCancel={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
