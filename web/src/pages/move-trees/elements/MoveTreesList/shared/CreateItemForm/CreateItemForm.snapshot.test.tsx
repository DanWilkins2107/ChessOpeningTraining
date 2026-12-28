import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CreateItemForm } from './CreateItemForm';

describe('CreateItemForm', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <CreateItemForm
        item="folder"
        parentFolder={null}
        modal={false}
        onCreated={() => {}}
        onCancel={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
