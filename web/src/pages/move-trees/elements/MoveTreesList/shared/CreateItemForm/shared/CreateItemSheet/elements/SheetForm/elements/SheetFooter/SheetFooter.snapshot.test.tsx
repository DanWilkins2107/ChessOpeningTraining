import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SheetFooter } from './SheetFooter';

describe('SheetFooter', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <SheetFooter
        name="Jobava"
        pending={false}
        error="Couldn't create your folder, try again"
        onCancel={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
