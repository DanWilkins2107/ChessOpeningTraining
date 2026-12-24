import { describe, expect, it } from 'vitest';
import { accessedByProblems } from './accessedByGate';

const HEADER = '-- Accessed by functions:';

const table = (name: string, ...block: string[]) =>
  [
    `create table public.${name} (id uuid primary key);`,
    `revoke all on table public.${name} from anon, authenticated;`,
    ...block,
    '',
    `grant select on table public.${name} to authenticated;`,
  ].join('\n');

const sqlFunction = (name: string, body: string, security = '') =>
  [
    `create function public.${name}()`,
    'returns void',
    'language plpgsql',
    security,
    "set search_path = ''",
    'as $$',
    'begin',
    `  ${body}`,
    'end;',
    '$$;',
    `revoke all on function public.${name}() from public;`,
    '',
  ].join('\n');

describe('accessedByProblems', () => {
  it('accepts a block listing each function that names the table', () => {
    expect(
      accessedByProblems({
        'cats.sql': table(
          'cats',
          HEADER,
          '--   feed_cat (definer)',
          '--   get_cats (invoker)',
          '--   pet_cat (invoker)',
        ),
        'feed_cat.sql': sqlFunction(
          'feed_cat',
          'update public.cats set fed = true;',
          'security definer',
        ),
        'get_cats.sql': sqlFunction(
          'get_cats',
          'select * from public.cats;',
          'security invoker',
        ),
        'pet_cat.sql': sqlFunction('pet_cat', 'delete from public.cats;'),
      }),
    ).toEqual([]);
  });

  it('rejects a function missing from the block', () => {
    expect(
      accessedByProblems({
        'cats.sql': table('cats', HEADER, '--   get_cats (invoker)'),
        'functions.sql':
          sqlFunction('get_cats', 'select * from public.cats;') +
          sqlFunction('pet_cat', 'delete from public.cats;'),
      }),
    ).toEqual([`cats.sql: "${HEADER}" is missing pet_cat (invoker)`]);
  });

  it('rejects a wrong definer or invoker', () => {
    expect(
      accessedByProblems({
        'cats.sql': table('cats', HEADER, '--   feed_cat (invoker)'),
        'feed_cat.sql': sqlFunction(
          'feed_cat',
          'update public.cats set fed = true;',
          'security definer',
        ),
      }),
    ).toEqual([
      `cats.sql: "${HEADER}" is missing feed_cat (definer)`,
      `cats.sql: "${HEADER}" wrongly lists feed_cat (invoker)`,
    ]);
  });

  it('rejects a listed function that only names the table in a comment', () => {
    expect(
      accessedByProblems({
        'cats.sql': table('cats', HEADER, '--   get_dogs (invoker)'),
        'get_dogs.sql': sqlFunction('get_dogs', 'return; -- not public.cats'),
      }),
    ).toEqual([
      `cats.sql: "${HEADER}" is missing none`,
      `cats.sql: "${HEADER}" wrongly lists get_dogs (invoker)`,
    ]);
  });

  it('counts a trigger function as accessing its table', () => {
    const trigger = [
      'create trigger check_cat',
      '  before insert on public.cats',
      '  for each row execute function public.check_cat();',
    ].join('\n');

    expect(
      accessedByProblems({
        'cats.sql': table('cats', `${HEADER} none`),
        'check_cat.sql': sqlFunction('check_cat', 'return new;') + trigger,
      }),
    ).toEqual([
      `cats.sql: "${HEADER}" is missing check_cat (invoker)`,
      `cats.sql: "${HEADER}" wrongly lists none`,
    ]);
  });

  it('requires a table no function accesses to say none', () => {
    expect(
      accessedByProblems({
        'cats.sql': table('cats', `${HEADER} none`),
        'dogs.sql': table('dogs'),
      }),
    ).toEqual([`dogs.sql: "${HEADER}" is missing none`]);
  });

  it('does not confuse a table with a longer name that starts the same', () => {
    expect(
      accessedByProblems({
        'cats.sql': table('cats', `${HEADER} none`),
        'get_toys.sql': sqlFunction(
          'get_toys',
          'select * from public.cats_toys;',
        ),
      }),
    ).toEqual([]);
  });
});
