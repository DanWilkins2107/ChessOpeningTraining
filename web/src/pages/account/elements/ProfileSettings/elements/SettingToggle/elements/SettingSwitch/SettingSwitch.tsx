import { useProfileSettings } from './elements/useProfileSettings/useProfileSettings';
import type { ProfileSetting } from '../../../../../../../../shared/profileSettingsQuery/profileSettingsQuery.constants';
import { ToggleSwitch } from '../../../../../../../../shared/ToggleSwitch/ToggleSwitch';

type SettingSwitchProps = {
  setting: ProfileSetting;
  chosen: boolean | undefined;
  choose: (value: boolean, loaded: boolean) => void;
};

export function SettingSwitch({ setting, chosen, choose }: SettingSwitchProps) {
  const loaded = useProfileSettings().data[setting];

  return (
    <ToggleSwitch
      id={setting}
      checked={chosen ?? loaded}
      onChange={(checked) => choose(checked, loaded)}
    />
  );
}
