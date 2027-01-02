import { useRef, useState } from 'react';
import type { ProfileSetting } from '../../../../../../../../shared/profileSettingsQuery/profileSettingsQuery.constants';
import { nextSaveState } from './elements/nextSaveState/nextSaveState';
import { useUpdateProfileSetting } from './elements/useUpdateProfileSetting/useUpdateProfileSetting';
import { SaveStatus } from '../../shared/SaveStatus/SaveStatus';
import type { SaveEvent } from './shared/SaveEvent/SaveEvent';
import { SaveEventType } from './shared/SaveEventType/SaveEventType';
import type { SaveState } from './shared/SaveState/SaveState';
import { SAVE_DELAY_MS } from './useSaveProfileSetting.constants';

export function useSaveProfileSetting(setting: ProfileSetting) {
  const update = useUpdateProfileSetting(setting);
  const [state, setState] = useState<SaveState>({
    status: SaveStatus.Untouched,
  });
  // React state stops updating on unmount, but a choice made just before
  // leaving the page must still save.
  const latestState = useRef(state);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  function dispatch(event: SaveEvent) {
    latestState.current = nextSaveState(latestState.current, event);
    setState(latestState.current);
    return latestState.current;
  }

  function choose(value: boolean, loadedValue: boolean) {
    const { status } = dispatch({
      type: SaveEventType.Chose,
      value,
      loadedValue,
    });
    if (status !== SaveStatus.Waiting) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(save, SAVE_DELAY_MS);
  }

  async function save() {
    let next = dispatch({ type: SaveEventType.SaveDelayEnded });
    while (next.status === SaveStatus.Saving) {
      const type = await update(next.valueBeingSent).then(
        () => SaveEventType.SaveSucceeded,
        () => SaveEventType.SaveFailed,
      );
      next = dispatch({ type });
    }
  }

  const { status, chosen } = state;
  const outcome =
    status === SaveStatus.Saved || status === SaveStatus.Failed
      ? status
      : undefined;

  return { chosen, choose, outcome };
}
