import { z } from '../../../../../../../../../../../../../../z';
import { engineSettingOptions } from '../../../../../../shared/engineSettingOptions/engineSettingOptions';
import { DEFAULTS } from '../../useEngineSettings.constants';

// Leaves out the on/off switch, so the engine always starts off.
export const savedSchema = z
  .object({
    lines: z.literal(engineSettingOptions.lines).catch(DEFAULTS.lines),
    maxDepth: z.literal(engineSettingOptions.maxDepth).catch(DEFAULTS.maxDepth),
    memoryMb: z.literal(engineSettingOptions.memoryMb).catch(DEFAULTS.memoryMb),
  })
  .catch(DEFAULTS);
