import { describe, expect, it } from 'vitest';
import { svgComponentProblems } from './svgComponentGate';

const FILE = 'src/elements/Tile/Tile.tsx';
const HINT =
  'renders an <svg> inside other markup — move it into its own icon component whose root is the <svg>';

const problemsIn = (text: string, file = FILE) =>
  svgComponentProblems({ [file]: text });

describe('svgComponentProblems', () => {
  const accepted = [
    'export function Icon() {\n  return <svg viewBox="0 0 24 24"><path d="M0 0" /></svg>;\n}',
    'export function Icon() {\n  return (\n    <svg>\n      <path d="M0 0" />\n    </svg>\n  );\n}',
    'export function Icon() {\n  return <svg />;\n}',
    'export const Icon = () => <svg><path /></svg>;',
    'export const Icon = () => (<svg />);',
    'export function Tile() {\n  return <span><Icon /></span>;\n}',
    'export function Tile() {\n  return <span><svg.Path /></span>;\n}',
    'export function Tile() {\n  return <span><Svg /></span>;\n}',
  ];

  it.each(accepted)('accepts %s', (text) => {
    expect(problemsIn(text)).toEqual([]);
  });

  const rejected: [string, number][] = [
    ['export function Tile() {\n  return <span><svg /></span>;\n}', 2],
    [
      'export function Tile() {\n  return (\n    <span>\n      <svg><path /></svg>\n    </span>\n  );\n}',
      4,
    ],
    ['export function Tile() {\n  return <><svg /></>;\n}', 2],
    ['export const Tile = () => <span>{open && <svg />}</span>;', 1],
    ['export const Tile = (open: boolean) => (open ? <svg /> : null);', 1],
    [
      'const icon = <svg />;\nexport const Tile = () => <span>{icon}</span>;',
      1,
    ],
  ];

  it.each(rejected)('rejects %s', (text, line) => {
    expect(problemsIn(text)).toEqual([`${FILE}:${line}: ${HINT}`]);
  });

  it('reports every nested svg', () => {
    expect(
      problemsIn('export const Tile = () => (\n  <p><svg /><svg /></p>\n);'),
    ).toEqual([`${FILE}:2: ${HINT}`, `${FILE}:2: ${HINT}`]);
  });

  const skipped = [
    'src/elements/Tile/Tile.test.tsx',
    'src/tests-shared/renderTile.tsx',
    'src/elements/Tile/Tile.css',
  ];

  it.each(skipped)('skips %s', (file) => {
    expect(problemsIn('const a = <span><svg /></span>;', file)).toEqual([]);
  });
});
