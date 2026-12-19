import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { NameInput } from './NameInput';

describe('NameInput', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <NameInput
        label="Folder name"
        value=""
        onChange={() => {}}
        onCancel={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
