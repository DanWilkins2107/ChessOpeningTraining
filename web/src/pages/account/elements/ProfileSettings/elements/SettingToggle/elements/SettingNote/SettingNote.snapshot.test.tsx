import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SaveStatus } from '../../shared/SaveStatus/SaveStatus';
import { SettingNote } from './SettingNote';

describe('SettingNote', () => {
  it('matches snapshot when saved', () => {
    const { container } = render(<SettingNote outcome={SaveStatus.Saved} />);
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot when saving failed', () => {
    const { container } = render(<SettingNote outcome={SaveStatus.Failed} />);
    expect(container).toMatchSnapshot();
  });
});
