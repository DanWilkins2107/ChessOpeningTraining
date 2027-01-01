import { describe, expect, it } from 'vitest';
import { SaveStatus } from '../../../../shared/SaveStatus/SaveStatus';
import type { SaveEvent } from '../../shared/SaveEvent/SaveEvent';
import { SaveEventType } from '../../shared/SaveEventType/SaveEventType';
import type { SaveState } from '../../shared/SaveState/SaveState';
import { nextSaveState } from './nextSaveState';

const choose = (value: boolean): SaveEvent => ({
  type: SaveEventType.Chose,
  value,
  loadedValue: true,
});
const SAVE_DELAY_ENDED_EVENT: SaveEvent = {
  type: SaveEventType.SaveDelayEnded,
};
const SAVE_SUCCEEDED_EVENT: SaveEvent = { type: SaveEventType.SaveSucceeded };
const SAVE_FAILED_EVENT: SaveEvent = { type: SaveEventType.SaveFailed };

const after = (...events: SaveEvent[]) =>
  events.reduce<SaveState>(nextSaveState, { status: SaveStatus.Untouched });

describe('nextSaveState', () => {
  it('waits after a choice, then saves it', () => {
    expect(after(choose(false))).toEqual({
      status: SaveStatus.Waiting,
      chosen: false,
      storedValue: true,
    });
    expect(after(choose(false), SAVE_DELAY_ENDED_EVENT)).toEqual({
      status: SaveStatus.Saving,
      chosen: false,
      storedValue: true,
      valueBeingSent: false,
    });
    expect(
      after(choose(false), SAVE_DELAY_ENDED_EVENT, SAVE_SUCCEEDED_EVENT),
    ).toEqual({
      status: SaveStatus.Saved,
      chosen: false,
      storedValue: false,
    });
  });

  it('saves nothing when the choice is undone before the wait ends', () => {
    expect(after(choose(false), choose(true), SAVE_DELAY_ENDED_EVENT)).toEqual({
      status: SaveStatus.Unchanged,
      chosen: true,
      storedValue: true,
    });
  });

  it('remembers what it stored over what was first loaded', () => {
    expect(
      after(
        choose(false),
        SAVE_DELAY_ENDED_EVENT,
        SAVE_SUCCEEDED_EVENT,
        choose(true),
      ),
    ).toEqual({
      status: SaveStatus.Waiting,
      chosen: true,
      storedValue: false,
    });
  });

  it('sends a choice made during a save once that save returns', () => {
    const saving = after(choose(false), SAVE_DELAY_ENDED_EVENT, choose(true));
    expect(saving).toEqual({
      status: SaveStatus.Saving,
      chosen: true,
      storedValue: true,
      valueBeingSent: false,
    });
    expect(nextSaveState(saving, SAVE_SUCCEEDED_EVENT)).toEqual({
      status: SaveStatus.Saving,
      chosen: true,
      storedValue: false,
      valueBeingSent: true,
    });
  });

  it('goes back to the stored value when a save fails', () => {
    expect(
      after(choose(false), SAVE_DELAY_ENDED_EVENT, SAVE_FAILED_EVENT),
    ).toEqual({
      status: SaveStatus.Failed,
      chosen: true,
      storedValue: true,
    });
  });

  it('drops choices made during a save that fails', () => {
    expect(
      after(
        choose(false),
        SAVE_DELAY_ENDED_EVENT,
        choose(true),
        choose(false),
        SAVE_FAILED_EVENT,
      ),
    ).toEqual({ status: SaveStatus.Failed, chosen: true, storedValue: true });
  });

  it('ignores the delay ending during a save', () => {
    const saving = after(choose(false), SAVE_DELAY_ENDED_EVENT);
    expect(nextSaveState(saving, SAVE_DELAY_ENDED_EVENT)).toBe(saving);
  });

  it.each([SAVE_DELAY_ENDED_EVENT, SAVE_SUCCEEDED_EVENT, SAVE_FAILED_EVENT])(
    'ignores $type once settled',
    (event) => {
      const saved = after(
        choose(false),
        SAVE_DELAY_ENDED_EVENT,
        SAVE_SUCCEEDED_EVENT,
      );
      expect(nextSaveState(saved, event)).toBe(saved);
    },
  );
});
