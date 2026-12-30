import process from 'node:process';
import config from '../../stryker.config.json' with { type: 'json' };
import { mutationFiles, splitFiles } from './shard.js';

const shardIndex = Number(process.env.SHARD_INDEX);
const shardCount = Number(process.env.SHARD_COUNT);
const mutate = splitFiles(mutationFiles(), shardCount)[shardIndex];
if (!mutate?.length)
  throw new Error(`Empty mutation shard ${shardIndex} of ${shardCount}`);

export default {
  ...config,
  plugins: ['@stryker-mutator/vitest-runner'],
  mutate,
  reporters: ['progress', 'json'],
  jsonReporter: { fileName: `reports/mutation/shard-${shardIndex}.json` },
};
