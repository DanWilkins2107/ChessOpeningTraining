import { useBoardSettings } from '../../../useBoardSettings/useBoardSettings';

export function BoardSettingsLoader() {
  useBoardSettings();
  return null;
}
