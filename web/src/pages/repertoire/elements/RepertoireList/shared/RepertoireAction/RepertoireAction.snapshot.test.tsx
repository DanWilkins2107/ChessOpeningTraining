import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RepertoireAction } from './RepertoireAction';

describe('RepertoireAction', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <RepertoireAction
        label="New thing"
        expanded={false}
        focus={false}
        onClick={() => {}}
      >
        +
      </RepertoireAction>,
    );
    expect(container).toMatchSnapshot();
  });
});
