import type { ReactNode } from 'react';

/* Prototype: six hand-drawn marks on a 48x48 grid. The build keeps one. */

const green = 'var(--accent)';
const gold = 'var(--highlight)';
const white = 'var(--surface-raised)';
const pale = 'var(--accent-surface)';

export const LOGOS: Record<
  string,
  { name: string; idea: string; mark: ReactNode }
> = {
  knight: {
    name: 'Knight badge',
    idea: 'The most recognisable piece, in the accent green.',
    mark: (
      <>
        <rect width="48" height="48" rx="11" fill={green} />
        <path
          fill={white}
          d="M22 7l2 4.500C32 13 36 20 36 29.500V36H17c0-6 3-8.500 6-11.500-3 1.200-5 1.500-7 3.500-1.300 1.300-2.300 2.500-4 2-2-.6-3.200-2.700-2.700-4.700.7-2.800 3.700-6.300 4.700-9.300.5-1.500 1.200-2.500 2.500-3.500L17 8l3 2z"
        />
        <circle cx="19.500" cy="17" r="1.600" fill={green} />
        <rect x="14" y="38" width="24" height="3.500" rx="1.750" fill={gold} />
      </>
    ),
  },
  tree: {
    name: 'Move tree',
    idea: 'One position, three replies. Gold is the line you play.',
    mark: (
      <>
        <g fill="none" stroke={green} strokeWidth="4.500" strokeLinecap="round">
          <path d="M10 24C22 24 22 9 36 9" />
          <path d="M10 24C22 24 22 39 36 39" />
        </g>
        <path d="M10 24h28" stroke={gold} strokeWidth="4.500" />
        <circle cx="9" cy="24" r="7" fill={green} />
        <circle cx="38" cy="9" r="5.500" fill={green} />
        <circle cx="38" cy="39" r="5.500" fill={green} />
        <circle cx="39" cy="24" r="6.500" fill={gold} />
      </>
    ),
  },
  pawntree: {
    name: 'Branching pawn',
    idea: 'A pawn whose head is the first move, branching into lines.',
    mark: (
      <>
        <g fill="none" stroke={green} strokeWidth="3.500" strokeLinecap="round">
          <path d="M24 21C24 13 10 17 10 8" />
          <path d="M24 21C24 13 38 17 38 8" />
        </g>
        <path d="M24 21V7" stroke={gold} strokeWidth="3.500" />
        <circle cx="10" cy="7" r="4.500" fill={green} />
        <circle cx="38" cy="7" r="4.500" fill={green} />
        <circle cx="24" cy="6" r="5" fill={gold} />
        <circle cx="24" cy="23" r="7" fill={green} />
        <path
          fill={green}
          d="M17 30h14c0 5 2 7.500 5 10 1.500 1.200 2 2.500 2 5H10c0-2.500.5-3.800 2-5 3-2.500 5-5 5-10z"
        />
      </>
    ),
  },
  board: {
    name: 'Pawn on the board',
    idea: 'Four squares and the pawn that starts every opening.',
    mark: (
      <>
        <rect width="48" height="48" rx="11" fill={green} />
        <path
          fill="var(--ink)"
          d="M24 0h13a11 11 0 0 1 11 11v13H24zM0 24h24v24H11A11 11 0 0 1 0 37z"
        />
        <circle cx="24" cy="14.500" r="6.500" fill={white} />
        <path
          fill={white}
          d="M17.500 21h13a1.750 1.750 0 0 1 0 3.500H28c.3 5 2 7.500 5 10 1.500 1.200 2 2.500 2 5H13c0-2.500.5-3.800 2-5 3-2.500 4.700-5 5-10h-2.500a1.750 1.750 0 0 1 0-3.500z"
        />
      </>
    ),
  },
  book: {
    name: 'Opening book',
    idea: 'An open book with a pawn stepping out of it.',
    mark: (
      <>
        <path
          fill={green}
          d="M2 20c8-2 16 0 22 5 6-5 14-7 22-5v21c-8-2-16-.5-22 4-6-4.500-14-6-22-4z"
        />
        <path d="M24 26v17" stroke={pale} strokeWidth="2" />
        <path
          fill={gold}
          stroke={white}
          strokeWidth="2.500"
          paintOrder="stroke"
          d="M24 2a6 6 0 0 0-3.800 10.600c-.4 4.400-2.200 7.400-5.200 10.400 3.500 1 6.300 2.400 9 4.500 2.700-2.100 5.500-3.500 9-4.500-3-3-4.800-6-5.200-10.400A6 6 0 0 0 24 2z"
        />
      </>
    ),
  },
  path: {
    name: "Knight's move",
    idea: 'The L-shaped jump, drawn as squares. Gold is where it lands.',
    mark: (
      <>
        <rect x="8" y="1" width="14.500" height="14.500" rx="3" fill={gold} />
        <g fill={green}>
          <rect x="25" y="1" width="14.500" height="14.500" rx="3" />
          <rect x="25" y="17" width="14.500" height="14.500" rx="3" />
          <rect x="25" y="33" width="14.500" height="14.500" rx="3" />
        </g>
      </>
    ),
  },
};

/* Round two: one hand-written SVG file per concept, keyed by file name. */
const files = import.meta.glob<string>('./concepts/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const svgFor = (id: string) => files[`./concepts/${id}.svg`];

const urls = import.meta.glob<string>('./concepts/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
});
export const logoUrl = (id: string) => urls[`./concepts/${id}.svg`];

export function Logo({ id, size }: { id: string; size: number }) {
  const file = svgFor(id);
  if (file) {
    return (
      <span
        className="logo-file"
        aria-hidden="true"
        style={{ width: size, height: size }}
        dangerouslySetInnerHTML={{ __html: file }}
      />
    );
  }
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      {LOGOS[id]?.mark}
    </svg>
  );
}
