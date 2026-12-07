import { describe, expect, it } from 'vitest';
import { LAYOUT, SLOT } from './tests-shared/layout';
import { renderTemplate } from './renderTemplate';

const SLOT_ERROR = `The layout must contain ${SLOT} exactly once`;

describe('renderTemplate', () => {
  it('fills the content slot and leaves Supabase tags untouched', () => {
    expect(
      renderTemplate(LAYOUT, '<a href="{{ .ConfirmationURL }}">Go</a>\n'),
    ).toBe(
      '<html><body>\n<a href="{{ .ConfirmationURL }}">Go</a>\n</body></html>\n',
    );
  });

  it('inserts replacement patterns like $& literally', () => {
    expect(renderTemplate(SLOT, 'Costs $& more')).toBe('Costs $& more');
  });

  it('rejects a layout without a content slot', () => {
    expect(() => renderTemplate('<html></html>', 'x')).toThrow(SLOT_ERROR);
  });

  it('rejects a layout with two content slots', () => {
    expect(() => renderTemplate(SLOT + SLOT, 'x')).toThrow(SLOT_ERROR);
  });
});
