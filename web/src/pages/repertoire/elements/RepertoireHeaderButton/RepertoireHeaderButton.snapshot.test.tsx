import { createRef } from 'react';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RepertoireHeaderButton } from './RepertoireHeaderButton';

describe('RepertoireHeaderButton', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <RepertoireHeaderButton
        label="New folder"
        expanded={false}
        ref={createRef()}
        onClick={() => {}}
      >
        Icon
      </RepertoireHeaderButton>,
    );
    expect(container).toMatchSnapshot();
  });
});
