import { spawnSync } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

let repo: string;
let logFolder: string;

beforeEach(() => {
  repo = mkdtempSync(path.join(tmpdir(), 'test-log-'));
  logFolder = path.join(repo, 'reports', 'tests');
  writeFileSync(path.join(repo, 'package.json'), '{ "type": "module" }');
  cpSync(import.meta.dirname, path.join(repo, 'meta', 'testLog'), {
    recursive: true,
  });
});

afterEach(() => rmSync(repo, { recursive: true }));

function run(script: string, { VITEST = 'true', args = [''] } = {}) {
  writeFileSync(
    path.join(repo, 'run.js'),
    `await import('./meta/testLog/testLog.js');\n${script}`,
  );
  return spawnSync(process.execPath, ['run.js', ...args], {
    cwd: repo,
    encoding: 'utf8',
    env: { ...process.env, VITEST },
  });
}

const logs = () => readdirSync(logFolder).sort();
const newestLog = () =>
  readFileSync(path.join(logFolder, logs().at(-1) ?? ''), 'utf8');

describe('testLog', () => {
  it('saves both output streams, without colour codes', () => {
    run(`
      process.stdout.write('\\x1b[32mpassed\\x1b[39m\\n');
      process.stderr.write(Buffer.from('warned\\n'));
    `);

    expect(newestLog()).toContain('\npassed\nwarned\n');
  });

  it('saves the command, start time and exit code', () => {
    const { status } = run('process.exitCode = 3;', {
      args: ['run', 'a b.test.ts'],
    });

    expect(status).toBe(3);
    expect(newestLog()).toContain('Command: vitest run "a b.test.ts"\n');
    expect(newestLog()).toMatch(/^Started: \d{4}-\d\d-\d\dT[\d:.]+Z$/m);
    expect(newestLog()).toContain('\nExit code: 3\n');
  });

  it('saves the error when the run crashes', () => {
    const { status } = run(`
      process.on('uncaughtException', (error) => {
        console.error(error.message);
        process.exit(1);
      });
      throw new Error('Docker is down');
    `);

    expect(status).toBe(1);
    expect(newestLog()).toContain('\nDocker is down\n\nExit code: 1\n');
  });

  it('prints the path of the log as the last line', () => {
    const { stdout } = run(`console.log('passed');`);

    const file = path.join('reports', 'tests', logs()[0]);
    expect(stdout).toBe(`passed\nFull output: ${file}\n`);
  });

  it('writes one log when several configs load it', () => {
    const { stdout } = run(`
      await import('./meta/testLog/testLog.js?again');
      console.log('passed');
    `);

    expect(logs()).toHaveLength(1);
    expect(stdout.match(/Full output/g)).toHaveLength(1);
    expect(newestLog().match(/passed/g)).toHaveLength(1);
  });

  it('keeps the newest 50 logs', () => {
    mkdirSync(logFolder, { recursive: true });
    const old = Array.from(
      { length: 51 },
      (_, i) => `2020-01-01T00-00-${String(i).padStart(2, '0')}.000Z-1.log`,
    );
    for (const file of old) writeFileSync(path.join(logFolder, file), '');

    run('');

    expect(logs()).toHaveLength(50);
    expect(logs().slice(0, 49)).toEqual(old.slice(2));
  });

  it('does nothing outside Vitest', () => {
    const { stdout } = run(`console.log('built');`, { VITEST: '' });

    expect(stdout).toBe('built\n');
    expect(existsSync(logFolder)).toBe(false);
  });
});
