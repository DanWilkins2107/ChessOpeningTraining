import { useRef, useState } from 'react';
import type { ProfileSetting } from '../../../../../../../../shared/profileSettingsQuery/profileSettingsQuery.constants';
import { nextSaveState } from './elements/nextSaveState/nextSaveState';
import { useUpdateProfileSetting } from './elements/useUpdateProfileSetting/useUpdateProfileSetting';
import type { SaveEvent } from './shared/SaveEvent/SaveEvent';
import type { SaveState } from './shared/SaveState/SaveState';

const SAVE_DELAY_MS = 500;

export function useSaveProfileSetting(setting: ProfileSetting) {
  const update = useUpdateProfileSetting(setting);
  const [state, setState] = useState<SaveState>({ status: 'untouched' });
  // React state stops updating on unmount, but a choice made just before
  // leaving the page must still save.
  const latest = useRef(state);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  function dispatch(event: SaveEvent) {
    latest.current = nextSaveState(latest.current, event);
    setState(latest.current);
    return latest.current;
  }

  function choose(value: boolean, loaded: boolean) {
    const { status } = dispatch({ type: 'chose', value, loaded });
    if (status !== 'waiting') return;
    clearTimeout(timer.current);
    timer.current = setTimeout(save, SAVE_DELAY_MS);
  }

  async function save() {
    let next = dispatch({ type: 'waited' });
    while (next.status === 'saving') {
      const type = await update(next.sending).then(
        () => 'stored' as const,
        () => 'refused' as const,
      );
      next = dispatch({ type });
    }
  }

  const { status, chosen } = state;
  const outcome =
    status === 'saved' || status === 'failed' ? status : undefined;

  return { chosen, choose, outcome };
}
