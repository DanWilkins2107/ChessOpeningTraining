import { describe, expect, it } from 'vitest';
import { excludeProblems, placementProblems } from './lowestCommonFolderGate';
import type { ModuleSources } from './lowestCommonFolderGate';

const TODAY = new Date('2026-09-01T00:00:00Z');

const imports = (...targets: string[]) =>
  targets.map((target) => `import { x } from '${target}';`).join('\n');

const MISPLACED: ModuleSources = {
  'src/elements/Foo/Foo.tsx': '',
  'src/pages/Home/page.tsx': imports('../../elements/Foo/Foo'),
};

describe('placementProblems', () => {
  it('accepts a module shared by two pages at their lowest common folder', () => {
    expect(
      placementProblems(
        {
          'src/shared/Foo/Foo.tsx': '',
          'src/pages/Home/page.tsx': imports('../../shared/Foo/Foo'),
          'src/pages/About/page.tsx': imports('../../shared/Foo/Foo'),
        },
        [],
      ),
    ).toEqual([]);
  });

  it('rejects an element consumed by two owners', () => {
    expect(
      placementProblems(
        {
          'src/elements/Foo/Foo.tsx': '',
          'src/pages/Home/page.tsx': imports('../../elements/Foo/Foo'),
          'src/elements/Bar/Bar.tsx': imports('../Foo/Foo'),
        },
        [],
      ),
    ).toEqual([
      'src/elements/Foo: consumed from src/elements/Bar, src/pages/Home, so it belongs in src/shared',
    ]);
  });

  it('rejects an element above the only page that consumes it', () => {
    expect(placementProblems(MISPLACED, [])).toEqual([
      'src/elements/Foo: consumed from src/pages/Home, so it belongs in src/pages/Home/elements',
    ]);
  });

  it('rejects a shared module with a single owner', () => {
    expect(
      placementProblems(
        {
          'src/shared/Foo/Foo.tsx': '',
          'src/pages/Home/page.tsx': imports('../../shared/Foo/Foo'),
        },
        [],
      ),
    ).toEqual([
      'src/shared/Foo: consumed from src/pages/Home, so it belongs in src/pages/Home/elements',
    ]);
  });

  it('shares a module used by a page and its element in the page', () => {
    expect(
      placementProblems(
        {
          'src/pages/Home/elements/Foo/Foo.tsx': '',
          'src/pages/Home/page.tsx': imports('./elements/Foo/Foo'),
          'src/pages/Home/elements/Bar/Bar.tsx': imports('../Foo/Foo'),
        },
        [],
      ),
    ).toEqual([
      'src/pages/Home/elements/Foo: consumed from src/pages/Home, src/pages/Home/elements/Bar, so it belongs in src/pages/Home/shared',
    ]);
  });

  it('places a module with one importer in the elements folder of that importer', () => {
    expect(
      placementProblems(
        {
          'src/pages/Home/elements/Foo/elements/Bar/Bar.tsx': '',
          'src/pages/Home/elements/Foo/Foo.tsx': imports('./elements/Bar/Bar'),
          'src/pages/Home/elements/Baz/Baz.tsx': '',
          'src/pages/Home/elements/Qux/Qux.tsx': imports('../Baz/Baz'),
        },
        [],
      ),
    ).toEqual([
      'src/pages/Home/elements/Baz: consumed from src/pages/Home/elements/Qux, so it belongs in src/pages/Home/elements/Qux/elements',
    ]);
  });

  it.each(['elements', 'shared'])(
    'shares a module used by two siblings in %s in the folder above',
    (folder) => {
      expect(
        placementProblems(
          {
            'src/pages/Home/elements/Foo/Foo.tsx': '',
            [`src/pages/Home/${folder}/Bar/Bar.tsx`]: imports(
              '../../elements/Foo/Foo',
            ),
            [`src/pages/Home/${folder}/Baz/Baz.tsx`]: imports(
              '../../elements/Foo/Foo',
            ),
          },
          [],
        ),
      ).toEqual([
        `src/pages/Home/elements/Foo: consumed from src/pages/Home/${folder}/Bar, src/pages/Home/${folder}/Baz, so it belongs in src/pages/Home/shared`,
      ]);
    },
  );

  it('shares a module in the outer of two importers when one contains the other', () => {
    expect(
      placementProblems(
        {
          'src/elements/Foo/Foo.tsx': imports(
            './shared/Baz/Baz',
            './elements/Qux/Qux',
          ),
          'src/elements/Foo/elements/Bar/Bar.tsx': imports(
            '../../shared/Baz/Baz',
            '../Qux/Qux',
          ),
          'src/elements/Foo/shared/Baz/Baz.tsx': '',
          'src/elements/Foo/elements/Qux/Qux.tsx': '',
        },
        [],
      ),
    ).toEqual([
      'src/elements/Foo/elements/Qux: consumed from src/elements/Foo, src/elements/Foo/elements/Bar, so it belongs in src/elements/Foo/shared',
    ]);
  });

  it('does not count a module nested in the one it imports as a consumer', () => {
    expect(
      placementProblems(
        {
          'src/pages/Home/page.tsx': imports('./elements/Foo/Foo'),
          'src/pages/Home/elements/Foo/Foo.tsx': imports('./elements/Bar/Bar'),
          'src/pages/Home/elements/Foo/elements/Bar/Bar.tsx':
            imports('../../Foo'),
        },
        [],
      ),
    ).toEqual([]);
  });

  it('places a module folder by consumers of any of its files but its own', () => {
    expect(
      placementProblems(
        {
          'src/elements/Foo/Foo.tsx': imports('./Foo.css', './Foo.constants'),
          'src/elements/Foo/Foo.css': '',
          'src/elements/Foo/Foo.constants.ts': '',
          'src/pages/Home/page.tsx': imports('../../elements/Foo/Foo'),
          'src/pages/About/page.tsx': imports(
            '../../elements/Foo/Foo.constants',
          ),
        },
        [],
      ),
    ).toEqual([
      'src/elements/Foo: consumed from src/pages/About, src/pages/Home, so it belongs in src/shared',
    ]);
  });

  it('ignores an import of an asset the gate does not track', () => {
    expect(
      placementProblems(
        { 'src/pages/Home/page.tsx': imports('../../elements/logo/logo.png') },
        [],
      ),
    ).toEqual([]);
  });

  it('leaves a module with no consumers alone', () => {
    expect(placementProblems({ 'src/elements/Foo/Foo.tsx': '' }, [])).toEqual(
      [],
    );
  });

  it('resolves extensionless and stylesheet imports', () => {
    expect(
      placementProblems(
        {
          'src/elements/Theme/Theme.css': '',
          'src/elements/useBoard/useBoard.ts': '',
          'src/pages/Home/page.tsx': imports(
            '../../elements/Theme/Theme.css',
            '../../elements/useBoard/useBoard',
          ),
        },
        [],
      ),
    ).toEqual([
      'src/elements/Theme: consumed from src/pages/Home, so it belongs in src/pages/Home/elements',
      'src/elements/useBoard: consumed from src/pages/Home, so it belongs in src/pages/Home/elements',
    ]);
  });

  it('places an svg by the importers of its module folder', () => {
    expect(
      placementProblems(
        {
          'src/elements/pieces/wK.svg': '<svg />',
          'src/pages/Home/page.tsx': imports('../../elements/pieces/wK.svg'),
        },
        [],
      ),
    ).toEqual([
      'src/elements/pieces: consumed from src/pages/Home, so it belongs in src/pages/Home/elements',
    ]);
  });

  it('sends a root module shared by two pages into the src shared folder', () => {
    const sources = {
      'src/common.ts': '',
      'src/pages/Home/page.tsx': imports('../../common'),
      'src/pages/About/page.tsx': imports('../../common'),
    };
    expect(placementProblems(sources, [])).toEqual([
      'src/common.ts: consumed from src/pages/About, src/pages/Home, so it belongs in src/shared',
    ]);
    expect(placementProblems(sources, ['src/common.ts'])).toEqual([]);
  });

  it('accepts a test helper at the lowest common folder of its tests', () => {
    expect(
      placementProblems(
        {
          'src/tests-shared/testUser.ts': '',
          'src/elements/session/session.integration.test.tsx': imports(
            '../../tests-shared/testUser',
          ),
          'src/router.integration.test.tsx': imports('./tests-shared/testUser'),
        },
        [],
      ),
    ).toEqual([]);
  });

  it('rejects test helpers above the only tests and helpers using them', () => {
    expect(
      placementProblems(
        {
          'src/tests-shared/renderAt.ts': '',
          'src/tests-shared/signIn.ts': '',
          'src/pages/Home/page.test.tsx': imports(
            '../../tests-shared/renderAt',
          ),
          'src/pages/Home/tests-shared/board.ts': imports(
            '../../../tests-shared/signIn',
          ),
        },
        [],
      ),
    ).toEqual([
      'src/tests-shared/renderAt.ts: consumed from src/pages/Home, so it belongs in src/pages/Home/tests-shared',
      'src/tests-shared/signIn.ts: consumed from src/pages/Home, so it belongs in src/pages/Home/tests-shared',
    ]);
  });

  it('places a test helper by the page above the module folders of its tests', () => {
    expect(
      placementProblems(
        {
          'src/pages/Home/tests-shared/renderAt.ts': '',
          'src/pages/Home/elements/Foo/Foo.test.tsx': imports(
            '../../tests-shared/renderAt',
          ),
          'src/pages/Home/elements/Foo/elements/Bar/Bar.test.tsx': imports(
            '../../../../tests-shared/renderAt',
          ),
        },
        [],
      ),
    ).toEqual([]);
  });

  it('places elements by app code alone and test helpers by tests alone', () => {
    expect(
      placementProblems(
        {
          'src/elements/Foo/Foo.tsx': '',
          'src/pages/Home/tests-shared/renderAt.ts': imports(
            '../../../elements/Foo/Foo',
          ),
          'src/pages/Home/page.test.tsx': imports('../../elements/Foo/Foo'),
          'src/tests-shared/testUser.ts': '',
          'src/pages/Home/page.tsx': imports('../../tests-shared/testUser'),
        },
        [],
      ),
    ).toEqual([]);
  });
});

describe('placementProblems in nested and group routes', () => {
  const GROUP_PAGES = {
    'src/pages/(auth)/SignIn/page.tsx': imports('../../../shared/Foo/Foo'),
    'src/pages/(auth)/SignUp/page.tsx': imports('../../../shared/Foo/Foo'),
  };

  it('rejects a module shared within a group left at the src shared folder', () => {
    expect(
      placementProblems({ 'src/shared/Foo/Foo.tsx': '', ...GROUP_PAGES }, []),
    ).toEqual([
      'src/shared/Foo: consumed from src/pages/(auth)/SignIn, src/pages/(auth)/SignUp, so it belongs in src/pages/(auth)/shared',
    ]);
  });

  it('accepts a module shared within a group at the group shared folder', () => {
    expect(
      placementProblems(
        {
          'src/pages/(auth)/shared/Foo/Foo.tsx': '',
          'src/pages/(auth)/SignIn/page.tsx': imports('../shared/Foo/Foo'),
          'src/pages/(auth)/SignUp/page.tsx': imports('../shared/Foo/Foo'),
        },
        [],
      ),
    ).toEqual([]);
  });

  it('shares a module used by a page and its nested child page in the parent', () => {
    expect(
      placementProblems(
        {
          'src/shared/Foo/Foo.tsx': '',
          'src/pages/account/page.tsx': imports('../../shared/Foo/Foo'),
          'src/pages/account/email/page.tsx': imports(
            '../../../shared/Foo/Foo',
          ),
        },
        [],
      ),
    ).toEqual([
      'src/shared/Foo: consumed from src/pages/account, src/pages/account/email, so it belongs in src/pages/account/shared',
    ]);
  });

  it('places a module used by one dynamic page in its elements folder', () => {
    expect(
      placementProblems(
        {
          'src/shared/Foo/Foo.tsx': '',
          'src/pages/folders/[folderId]/page.tsx': imports(
            '../../../shared/Foo/Foo',
          ),
        },
        [],
      ),
    ).toEqual([
      'src/shared/Foo: consumed from src/pages/folders/[folderId], so it belongs in src/pages/folders/[folderId]/elements',
    ]);
  });

  it.each([
    [
      'another group',
      'src/pages/(app)/Home/page.tsx',
      '../../(auth)/shared/Foo/Foo',
      'src/pages/(app)/Home, src/pages/(auth)/SignIn',
    ],
    [
      'a plain route',
      'src/pages/Home/page.tsx',
      '../(auth)/shared/Foo/Foo',
      'src/pages/(auth)/SignIn, src/pages/Home',
    ],
  ])(
    'sends a module shared by a group and %s to the src shared folder',
    (_, otherPage, target, owners) => {
      expect(
        placementProblems(
          {
            'src/pages/(auth)/shared/Foo/Foo.tsx': '',
            'src/pages/(auth)/SignIn/page.tsx': imports('../shared/Foo/Foo'),
            [otherPage]: imports(target),
          },
          [],
        ),
      ).toEqual([
        `src/pages/(auth)/shared/Foo: consumed from ${owners}, so it belongs in src/shared`,
      ]);
    },
  );

  it('places test helpers used within one group in the group tests-shared folder', () => {
    expect(
      placementProblems(
        {
          'src/tests-shared/signIn.ts': '',
          'src/pages/(auth)/SignIn/page.test.tsx': imports(
            '../../../tests-shared/signIn',
          ),
          'src/pages/(auth)/SignUp/page.test.tsx': imports(
            '../../../tests-shared/signIn',
          ),
        },
        [],
      ),
    ).toEqual([
      'src/tests-shared/signIn.ts: consumed from src/pages/(auth)/SignIn, src/pages/(auth)/SignUp, so it belongs in src/pages/(auth)/tests-shared',
    ]);
  });
});

describe('excludeProblems', () => {
  const exclude = (path: string, expiry = '2026-09-20') => [
    { path, expiry, reason: 'moving with the analysis page' },
  ];

  it('accepts a live exclude on a module folder that is still misplaced', () => {
    expect(
      excludeProblems(MISPLACED, [], exclude('src/elements/Foo'), TODAY),
    ).toEqual([]);
  });

  it('rejects an expired exclude', () => {
    expect(
      excludeProblems(
        MISPLACED,
        [],
        exclude('src/elements/Foo', '2026-08-31'),
        TODAY,
      ),
    ).toEqual(['src/elements/Foo: expiry 2026-08-31 has passed']);
  });

  it('rejects an exclude parked more than 60 days out', () => {
    expect(
      excludeProblems(
        MISPLACED,
        [],
        exclude('src/elements/Foo', '2026-11-01'),
        TODAY,
      ),
    ).toEqual(['src/elements/Foo: expiry 2026-11-01 is more than 60 days out']);
  });

  it.each(['2026-09-31', 'soon'])('rejects the expiry %s', (expiry) => {
    expect(
      excludeProblems(
        MISPLACED,
        [],
        exclude('src/elements/Foo', expiry),
        TODAY,
      ),
    ).toEqual([`src/elements/Foo: expiry ${expiry} is not a real date`]);
  });

  it('rejects an exclude naming a module that does not exist', () => {
    expect(
      excludeProblems(MISPLACED, [], exclude('src/elements/Gone'), TODAY),
    ).toEqual(['src/elements/Gone: exclude names no module']);
  });

  it('rejects an exclude naming a file inside a module folder', () => {
    expect(
      excludeProblems(
        MISPLACED,
        [],
        exclude('src/elements/Foo/Foo.tsx'),
        TODAY,
      ),
    ).toEqual(['src/elements/Foo/Foo.tsx: exclude names no module']);
  });

  it('rejects an exclude on a module that is now correctly placed', () => {
    expect(
      excludeProblems(MISPLACED, [], exclude('src/pages/Home/page.tsx'), TODAY),
    ).toEqual(['src/pages/Home/page.tsx: exclude is no longer needed']);
  });

  it('rejects a root exception naming a module that does not exist', () => {
    expect(excludeProblems(MISPLACED, ['src/gone.ts'], [], TODAY)).toEqual([
      'src/gone.ts: root exception names no module',
    ]);
    expect(
      excludeProblems(MISPLACED, ['src/pages/Home/page.tsx'], [], TODAY),
    ).toEqual([]);
  });
});
