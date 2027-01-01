import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { RadioGroup } from './RadioGroup';

describe('RadioGroup', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <RadioGroup
        legend="Side"
        options={[
          { value: 'white', label: 'White' },
          { value: 'black', label: 'Black' },
        ]}
        value="black"
        onChange={() => {}}
      >
        <p>Below the options</p>
      </RadioGroup>,
    );
    expect(container).toMatchSnapshot();
  });
});
