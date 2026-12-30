import { readFileSync } from 'node:fs';
import process from 'node:process';

let detected = 0;
let survived = 0;
let uncovered = 0;
const shardCount = Number(process.env.SHARD_COUNT);
if (!Number.isInteger(shardCount) || shardCount < 1)
  throw new Error('Invalid shard count');

for (let shardIndex = 0; shardIndex < shardCount; shardIndex++) {
  try {
    const path = `reports/mutation/shard-${shardIndex}.json`;
    const report = JSON.parse(readFileSync(path, 'utf8'));
    for (const [file, { mutants }] of Object.entries(report.files)) {
      for (const mutant of mutants) {
        const { status, location, mutatorName, replacement } = mutant;
        if (status === 'Killed' || status === 'Timeout') detected++;
        if (status !== 'Survived' && status !== 'NoCoverage') continue;
        if (status === 'Survived') survived++;
        else uncovered++;
        const { line, column } = location.start;
        console.log(
          `${file}:${line}:${column} ${status} ${mutatorName} #${shardIndex}/${mutant.id} -> ${JSON.stringify(replacement)}`,
        );
      }
    }
  } catch (error) {
    console.error(`Incomplete mutation report for shard ${shardIndex}`, error);
    process.exitCode = 1;
  }
}

const total = detected + survived + uncovered;
console.log(
  `${detected} detected, ${survived} survived, ${uncovered} uncovered`,
);
if (total && !process.exitCode) {
  console.log(
    `Mutation score: ${((100 * detected) / total).toFixed(2)}% (required 100%)`,
  );
}
if (!total || survived || uncovered) process.exitCode = 1;
