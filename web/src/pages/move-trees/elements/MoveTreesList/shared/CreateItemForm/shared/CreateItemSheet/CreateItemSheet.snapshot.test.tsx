import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CreateItemSheet } from './CreateItemSheet';

describe('CreateItemSheet', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <CreateItemSheet
        title="New folder"
        folderName="London"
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
