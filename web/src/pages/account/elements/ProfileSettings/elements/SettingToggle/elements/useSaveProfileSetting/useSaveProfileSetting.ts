import { useRef, useState } from 'react';
import type { ProfileSetting } from '../../../../../../../../shared/profileSettingsQuery/profileSettingsQuery.constants';
import { useUpdateProfileSetting } from './elements/useUpdateProfileSetting/useUpdateProfileSetting';
import { SAVE_DELAY_MS } from './useSaveProfileSetting.constants';

type SaveOutcome = 'saved' | 'failed';

export function useSaveProfileSetting(setting: ProfileSetting) {
  const update = useUpdateProfileSetting(setting);
  const [chosen, setChosen] = useState<boolean>();
  const [outcome, setOutcome] = useState<SaveOutcome>();
  const saved = useRef<boolean>(undefined);
  const latest = useRef<boolean>(undefined);
  const sending = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  function choose(value: boolean, loaded: boolean) {
    saved.current ??= loaded;
    latest.current = value;
    setChosen(value);
    setOutcome(undefined);
    clearTimeout(timer.current);
    timer.current = setTimeout(saveLatest, SAVE_DELAY_MS);
  }

  async function saveLatest() {
    if (sending.current) return;
    sending.current = true;
    let result: SaveOutcome | undefined;
    while (latest.current !== saved.current) {
      const value = latest.current!;
      try {
        await update(value);
      } catch {
        setChosen(saved.current);
        result = 'failed';
        break;
      }
      saved.current = value;
      result = 'saved';
    }
    setOutcome(result);
    sending.current = false;
  }

  return { chosen, choose, outcome };
}
