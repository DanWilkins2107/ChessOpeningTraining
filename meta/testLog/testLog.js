import { mkdirSync, openSync, readdirSync, rmSync, writeSync } from 'node:fs';
import path from 'node:path';
import { stripVTControlCharacters } from 'node:util';

const LOGS_KEPT = 50;
const STARTED = Symbol.for('chess-opening-training.testLog');

const repoRoot = path.join(import.meta.dirname, '..', '..');
const logFolder = path.join(repoRoot, 'reports', 'tests');

if (process.env.VITEST && !globalThis[STARTED]) {
  globalThis[STARTED] = true;
  startLog();
}

function startLog() {
  const startedAt = new Date().toISOString();
  const logFile = path.join(
    logFolder,
    `${startedAt.replaceAll(':', '-')}-${process.pid}.log`,
  );
  mkdirSync(logFolder, { recursive: true });
  const log = openSync(logFile, 'a');

  writeSync(
    log,
    `Command: ${commandLine()}\nFolder: ${process.cwd()}\nStarted: ${startedAt}\n\n`,
  );
  copyWrites(process.stdout, log);
  copyWrites(process.stderr, log);
  deleteOldLogs();

  process.on('exit', (code) => {
    writeSync(log, `\nExit code: ${code}\n`);
    process.stdout.write(
      `Full output: ${path.relative(process.cwd(), logFile)}\n`,
    );
  });
}

function commandLine() {
  return ['vitest', ...process.argv.slice(2)]
    .map((arg) => (/\s/.test(arg) ? JSON.stringify(arg) : arg))
    .join(' ');
}

function copyWrites(stream, log) {
  const write = stream.write;
  stream.write = function (chunk, ...rest) {
    writeSync(log, stripVTControlCharacters(Buffer.from(chunk).toString()));
    return write.call(this, chunk, ...rest);
  };
}

function deleteOldLogs() {
  const logs = readdirSync(logFolder)
    .filter((file) => file.endsWith('.log'))
    .sort();
  for (const file of logs.slice(0, -LOGS_KEPT)) {
    rmSync(path.join(logFolder, file), { force: true });
  }
}
