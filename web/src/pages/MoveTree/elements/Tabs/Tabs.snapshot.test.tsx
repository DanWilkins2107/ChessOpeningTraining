import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Tabs } from './Tabs';

describe('Tabs', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <Tabs
        label="Panel"
        tabs={[
          { label: 'Moves', content: 'No moves yet.' },
          { label: 'Engine', content: 'Engine is off.' },
        ]}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
