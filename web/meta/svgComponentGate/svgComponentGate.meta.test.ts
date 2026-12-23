import { expect, it } from 'vitest';
import { svgComponentProblems } from './svgComponentGate';
import { moduleSources } from '../lowestCommonFolderGate/lowestCommonFolderGate';

const sources = moduleSources();

it('keeps every <svg> in its own icon component', () => {
  expect(Object.keys(sources).length).toBeGreaterThan(0);
  expect(svgComponentProblems(sources)).toEqual([]);
});
