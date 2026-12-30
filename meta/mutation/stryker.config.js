import process from 'node:process';
import config from '../../stryker.config.json' with { type: 'json' };
import { mutationFiles, splitFiles } from './shard.js';

const index = Number(process.env.SHARD_INDEX);
const count = Number(process.env.SHARD_COUNT);
const mutate = splitFiles(mutationFiles(), count)[index];
if (!mutate?.length)
  throw new Error(`Empty mutation shard ${index} of ${count}`);

export default {
  ...config,
  plugins: ['@stryker-mutator/vitest-runner'],
  mutate,
  reporters: ['progress', 'json'],
  jsonReporter: { fileName: `reports/mutation/shard-${index}.json` },
};
