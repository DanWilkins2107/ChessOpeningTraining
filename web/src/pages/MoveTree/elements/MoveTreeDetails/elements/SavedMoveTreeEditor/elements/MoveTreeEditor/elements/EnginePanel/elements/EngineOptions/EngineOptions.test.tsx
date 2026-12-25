import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { buildEngine } from '../../../../shared/Engine/Engine.builder.test';
import { EngineOptions } from './EngineOptions';

it.each([
  ['5', { lines: 5 }],
  ['40', { maxDepth: 40 }],
  ['∞', { maxDepth: null }],
  ['256 MB', { memoryMb: 256 }],
])('changes only the setting that %s belongs to', (name, changes) => {
  const onChange = vi.fn();
  render(
    <EngineOptions settings={buildEngine().settings} onChange={onChange} />,
  );

  fireEvent.click(screen.getByRole('button', { name }));

  expect(onChange.mock.calls).toEqual([[changes]]);
});
