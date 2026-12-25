import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { SettingNote } from './SettingNote';

describe('SettingNote', () => {
  it('matches snapshot when saved', () => {
    const { container } = render(<SettingNote outcome="saved" />);
    expect(container).toMatchSnapshot();
  });

  it('matches snapshot when saving failed', () => {
    const { container } = render(<SettingNote outcome="failed" />);
    expect(container).toMatchSnapshot();
  });
});
