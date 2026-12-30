import { globSync, statSync } from 'node:fs';
import config from '../../stryker.config.json' with { type: 'json' };

export function mutationFiles() {
  const [include, ...exclusions] = config.mutate;
  const files = globSync(include, {
    exclude: exclusions.map((pattern) => pattern.slice(1)),
  });
  return files.map((file) => file.replaceAll('\\', '/')).sort();
}

export function splitFiles(files, count) {
  const shards = Array.from({ length: count }, () => []);
  // Source size approximates mutant count. Spread large files across runners.
  files
    .map((file) => ({ file, size: statSync(file).size }))
    .sort((a, b) => b.size - a.size)
    .forEach(({ file }, index) => shards[index % count].push(file));
  return shards;
}
