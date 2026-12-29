// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { useEngineSettings } from './useEngineSettings';

const KEY = 'engine_settings';
const DEFAULTS = { on: false, lines: 3, maxDepth: 30, memoryMb: 64 };

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
});

const loadedSettings = () =>
  renderHook(() => useEngineSettings()).result.current.settings;

it('uses the defaults when nothing is saved', () => {
  expect(loadedSettings()).toEqual(DEFAULTS);
});

it('restores the settings chosen last time, with the engine off', () => {
  // Given every setting changed, one at a time
  const { result, unmount } = renderHook(() => useEngineSettings());
  act(() => result.current.changeSettings({ on: true }));
  act(() => result.current.changeSettings({ lines: 5 }));
  act(() => result.current.changeSettings({ maxDepth: null }));
  act(() => result.current.changeSettings({ memoryMb: 256 }));
  const chosen = { lines: 5, maxDepth: null, memoryMb: 256 };
  expect(result.current.settings).toEqual({ on: true, ...chosen });

  // When the page is opened again
  unmount();

  // Then they are all back, apart from the switch
  expect(loadedSettings()).toEqual({ on: false, ...chosen });
});

it.each(['{not json', 'null', '7', '[]'])(
  'uses the defaults when %s is saved',
  (saved) => {
    localStorage.setItem(KEY, saved);

    expect(loadedSettings()).toEqual(DEFAULTS);
  },
);

it.each([
  ['lines', { lines: 6 }, { lines: 3 }],
  ['depth', { maxDepth: 25 }, { maxDepth: 30 }],
  ['memory', { memoryMb: '16' }, { memoryMb: 64 }],
  ['memory', { memoryMb: undefined }, { memoryMb: 64 }],
])('replaces only the %s when saved as %o', (_, invalid, replaced) => {
  const valid = { lines: 2, maxDepth: 40, memoryMb: 16 };
  localStorage.setItem(KEY, JSON.stringify({ ...valid, ...invalid }));

  expect(loadedSettings()).toEqual({ on: false, ...valid, ...replaced });
});

it('still changes the settings when the browser blocks storage', () => {
  // Given storage that throws on every use
  const blocked = () => {
    throw new DOMException('Blocked', 'SecurityError');
  };
  // mock-reason: jsdom has no setting that blocks storage.
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(blocked);
  // mock-reason: jsdom has no setting that blocks storage.
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(blocked);
  const { result } = renderHook(() => useEngineSettings());
  expect(result.current.settings).toEqual(DEFAULTS);

  // When a setting is changed
  act(() => result.current.changeSettings({ lines: 1 }));

  // Then it applies
  expect(result.current.settings).toEqual({ ...DEFAULTS, lines: 1 });
});
