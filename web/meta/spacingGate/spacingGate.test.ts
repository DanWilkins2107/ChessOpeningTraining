import { describe, expect, it } from 'vitest';
import { hardCodedSizesIn, problemsIn } from './spacingGate';

const inRule = (declaration: string) =>
  hardCodedSizesIn(`.a { ${declaration}; }`);

describe('spacing gate', () => {
  it.each([
    'gap: 0.35rem',
    'row-gap: 12px',
    'padding: var(--gap-sm) 0.75rem',
    'padding-inline: .5em',
    'margin: -2px 0',
    'margin-left: 5%',
    'margin: calc(var(--gap-sm) + 1px)',
    'scroll-margin-top: 4px',
    'padding: var(--missing, 4px)',
    'font-size: 0.875rem',
    'font-size: small',
    'font: 700 14px/1.5 serif',
  ])('rejects %s', (declaration) => {
    expect(inRule(declaration)).toEqual([declaration]);
  });

  it.each([
    'gap: var(--gap-2xs)',
    'padding: 0 var(--gap-sm)',
    'margin: 0px auto',
    'margin: calc(-1 * var(--gap-md))',
    'font: inherit',
    'font-size: var(--text-md)',
    'font-weight: 600',
    'width: 12px',
    '--gap-sm: 0.5rem',
  ])('accepts %s', (declaration) => {
    expect(inRule(declaration)).toEqual([]);
  });

  it('ignores comments', () => {
    expect(hardCodedSizesIn('.a { /* gap: 2px; */ color: red; }')).toEqual([]);
  });

  it('finds every one, across lines and inside media queries', () => {
    expect(
      hardCodedSizesIn(`
        .a { gap: 2px; }
        @media (max-width: 480px) {
          .a {
            padding:
              var(--gap-sm)
              3px;
          }
        }
      `),
    ).toHaveLength(2);
  });

  it('names the file and the fix', () => {
    expect(problemsIn('src/a.css', '.a { gap: 2px; }')).toEqual([
      'src/a.css: gap: 2px (use a --gap-* or --text-* variable from theme.css)',
    ]);
  });
});
