import { globSync, statSync } from 'node:fs';
import config from '../../stryker.config.json' with { type: 'json' };

export function mutationFiles(patterns: string[] = config.mutate) {
  let files = new Set<string>();
  // Stryker applies patterns in order, so later patterns can re-include files.
  for (const pattern of patterns) {
    const exclude = pattern.startsWith('!');
    const matches = new Set(globSync(exclude ? pattern.slice(1) : pattern));
    files = exclude ? files.difference(matches) : files.union(matches);
  }
  return [...files].map((file) => file.replaceAll('\\', '/')).sort();
}

export function splitFiles(files: string[], shardCount: number) {
  const shards = Array.from({ length: shardCount }, (): string[] => []);
  // Source size approximates mutant count. Spread large files across runners.
  files
    .map((file) => ({ file, size: statSync(file).size }))
    .sort((a, b) => b.size - a.size)
    .forEach(({ file }, index) => shards[index % shardCount].push(file));
  return shards;
}
