import { z } from '../../../../../../../../../../../../../../z';
import { engineSettingOptions } from '../../../../../../shared/engineSettingOptions/engineSettingOptions';
import { DEFAULT_SAVED_SETTINGS } from '../../useEngineSettings.constants';

// Leaves out the on/off switch, so the engine always starts off.
export const savedSettingsSchema = z
  .object({
    lines: z
      .literal(engineSettingOptions.lines)
      .catch(DEFAULT_SAVED_SETTINGS.lines),
    maxDepth: z
      .literal(engineSettingOptions.maxDepth)
      .catch(DEFAULT_SAVED_SETTINGS.maxDepth),
    memoryMb: z
      .literal(engineSettingOptions.memoryMb)
      .catch(DEFAULT_SAVED_SETTINGS.memoryMb),
  })
  .catch(DEFAULT_SAVED_SETTINGS);
