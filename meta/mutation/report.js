import { readFileSync } from 'node:fs';
import process from 'node:process';

let detected = 0;
let survived = 0;
let uncovered = 0;
const count = Number(process.env.SHARD_COUNT);
if (!Number.isInteger(count) || count < 1)
  throw new Error('Invalid shard count');

for (let index = 0; index < count; index++) {
  try {
    const path = `reports/mutation/shard-${index}.json`;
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
          `${file}:${line}:${column} ${status} ${mutatorName} #${index}/${mutant.id} -> ${JSON.stringify(replacement)}`,
        );
      }
    }
  } catch (error) {
    console.error(`Incomplete mutation report for shard ${index}`, error);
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
