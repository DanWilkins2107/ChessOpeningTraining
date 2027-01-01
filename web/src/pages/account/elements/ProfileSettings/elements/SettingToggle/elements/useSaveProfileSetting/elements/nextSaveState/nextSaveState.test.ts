import { describe, expect, it } from 'vitest';
import type { SaveEvent } from '../../shared/SaveEvent/SaveEvent';
import type { SaveState } from '../../shared/SaveState/SaveState';
import { nextSaveState } from './nextSaveState';

const choose = (value: boolean): SaveEvent => ({
  type: 'chose',
  value,
  loaded: true,
});
const WAITED_EVENT: SaveEvent = { type: 'waited' };
const STORED_EVENT: SaveEvent = { type: 'stored' };
const REFUSED_EVENT: SaveEvent = { type: 'refused' };

const after = (...events: SaveEvent[]) =>
  events.reduce<SaveState>(nextSaveState, { status: 'untouched' });

describe('nextSaveState', () => {
  it('waits after a choice, then saves it', () => {
    expect(after(choose(false))).toEqual({
      status: 'waiting',
      chosen: false,
      stored: true,
    });
    expect(after(choose(false), WAITED_EVENT)).toEqual({
      status: 'saving',
      chosen: false,
      stored: true,
      sending: false,
    });
    expect(after(choose(false), WAITED_EVENT, STORED_EVENT)).toEqual({
      status: 'saved',
      chosen: false,
      stored: false,
    });
  });

  it('saves nothing when the choice is undone before the wait ends', () => {
    expect(after(choose(false), choose(true), WAITED_EVENT)).toEqual({
      status: 'unchanged',
      chosen: true,
      stored: true,
    });
  });

  it('remembers what it stored over what was first loaded', () => {
    expect(
      after(choose(false), WAITED_EVENT, STORED_EVENT, choose(true)),
    ).toEqual({
      status: 'waiting',
      chosen: true,
      stored: false,
    });
  });

  it('sends a choice made during a save once that save returns', () => {
    const saving = after(choose(false), WAITED_EVENT, choose(true));
    expect(saving).toEqual({
      status: 'saving',
      chosen: true,
      stored: true,
      sending: false,
    });
    expect(nextSaveState(saving, STORED_EVENT)).toEqual({
      status: 'saving',
      chosen: true,
      stored: false,
      sending: true,
    });
  });

  it('goes back to the stored value when a save fails', () => {
    expect(after(choose(false), WAITED_EVENT, REFUSED_EVENT)).toEqual({
      status: 'failed',
      chosen: true,
      stored: true,
    });
  });

  it('drops choices made during a save that fails', () => {
    expect(
      after(
        choose(false),
        WAITED_EVENT,
        choose(true),
        choose(false),
        REFUSED_EVENT,
      ),
    ).toEqual({ status: 'failed', chosen: true, stored: true });
  });

  it.each([WAITED_EVENT, STORED_EVENT, REFUSED_EVENT])(
    'ignores $type once settled',
    (event) => {
      const saved = after(choose(false), WAITED_EVENT, STORED_EVENT);
      expect(nextSaveState(saved, event)).toBe(saved);
    },
  );
});
