import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SettingChoice } from './SettingChoice';

describe('SettingChoice', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <SettingChoice
        label="Lines"
        options={[1, 2]}
        value={2}
        onChange={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
