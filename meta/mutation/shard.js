import { globSync, statSync } from 'node:fs';
import config from '../../stryker.config.json' with { type: 'json' };

export function mutationFiles(patterns = config.mutate) {
  const files = new Set();
  // Stryker applies patterns in order, so later patterns can re-include files.
  for (const pattern of patterns) {
    const exclude = pattern.startsWith('!');
    for (const file of globSync(exclude ? pattern.slice(1) : pattern)) {
      if (exclude) files.delete(file);
      else files.add(file);
    }
  }
  return [...files].map((file) => file.replaceAll('\\', '/')).sort();
}

export function splitFiles(files, shardCount) {
  const shards = Array.from({ length: shardCount }, () => []);
  // Source size approximates mutant count. Spread large files across runners.
  files
    .map((file) => ({ file, size: statSync(file).size }))
    .sort((a, b) => b.size - a.size)
    .forEach(({ file }, index) => shards[index % shardCount].push(file));
  return shards;
}
