import { expect, it } from 'vitest';
import { readProgress } from './readProgress';

const progressAt = (search: string) =>
  readProgress(new URLSearchParams(search));

it.each([
  ['', 'welcome'],
  ['step=pick', 'welcome'],
  ['step=pick&level=nonsense', 'welcome'],
  ['step=nonsense&level=under_800&tree=italian', 'welcome'],
  ['step=welcome&level=under_800&tree=italian', 'welcome'],
  ['step=pick&level=under_800', 'pick'],
  ['step=pick&level=under_800&tree=italian', 'pick'],
  ['step=build&level=under_800', 'pick'],
  ['step=build&level=under_800&tree=nonsense', 'pick'],
  ['step=build&level=under_800&tree=italian', 'build'],
  ['step=train&level=under_800&tree=italian', 'train'],
  ['step=done&level=under_800&tree=italian', 'done'],
])('reads "%s" as the %s step', (search, step) => {
  expect(progressAt(search).step).toBe(step);
});

it.each([
  ['', undefined],
  ['rating=over_1700', 'over_1700'],
  ['rating=nonsense', undefined],
  ['rating=over_1700&level=under_800', 'under_800'],
  ['rating=over_1700&level=nonsense', 'over_1700'],
])('reads the level from "%s" as %s', (search, level) => {
  expect(progressAt(search)).toEqual({ step: 'welcome', level });
});

it('finds the picked tree', () => {
  expect(progressAt('step=build&level=under_800&tree=caro_kann')).toMatchObject(
    {
      tree: { name: 'Introduction to the Caro-Kann' },
    },
  );
});
