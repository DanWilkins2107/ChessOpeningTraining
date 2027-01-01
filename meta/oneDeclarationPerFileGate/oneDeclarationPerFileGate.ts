import { readFileSync } from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import { boundNames, hasModifier } from '../shared/declarations/declarations';
import { mayHoldSeveralValues } from '../shared/mayHoldSeveralValues/mayHoldSeveralValues';
import { repoRoot } from '../shared/repoPaths/repoPaths';
import { trackedTypeScript } from '../shared/trackedTypeScript/trackedTypeScript';

type Sources = Record<string, string>;

type Declaration = { name: string; definition?: ts.Node };

const TEST = /\.test\.tsx?$/;
const TEST_SETUP = /^web\/tests\//;
const CONFIG = /\.config\.ts$/;

export function trackedSources(): Sources {
  return Object.fromEntries(
    trackedTypeScript().map((file) => [
      file,
      readFileSync(path.join(repoRoot, file), 'utf8'),
    ]),
  );
}

export function oneDeclarationProblems(
  sources: Sources,
  excluded: string[],
): string[] {
  return Object.entries(sources)
    .filter(([file]) => !excluded.includes(file))
    .map(([file, text]) => ({ file, names: namesToSplitUp(file, text) }))
    .filter(({ names }) => names.length > 0)
    .map(
      ({ file, names }) =>
        `${file}: declares ${names.join(', ')} — split it so each file declares one function or constant (constants can share a *.constants.ts file)`,
    );
}

export function staleExcludes(sources: Sources, excluded: string[]): string[] {
  return excluded
    .filter((file) => namesToSplitUp(file, sources[file] ?? '').length === 0)
    .map(
      (file) =>
        `${file}: no longer breaks the rule — remove it from EXCLUDED_FILES`,
    );
}

// The names a file declares, if they should be in files of their own.
function namesToSplitUp(file: string, text: string): string[] {
  if (isExempt(file)) return [];
  const declarations = topLevelDeclarations(file, text);
  if (declarations.length < 2 || callEachOther(declarations)) return [];
  return declarations.map(({ name }) => name);
}

const isExempt = (file: string) =>
  mayHoldSeveralValues(file) ||
  TEST.test(file) ||
  TEST_SETUP.test(file) ||
  CONFIG.test(file);

const topLevelDeclarations = (file: string, text: string): Declaration[] =>
  ts
    .createSourceFile(file, text, ts.ScriptTarget.Latest)
    .statements.flatMap(declarationsIn);

function declarationsIn(statement: ts.Statement): Declaration[] {
  if (isDeclareOrOverload(statement)) return [];
  if (ts.isVariableStatement(statement)) return variablesIn(statement);
  if (isDefaultValue(statement)) return [{ name: 'default' }];
  return isFunctionClassOrEnum(statement)
    ? [{ name: nameOf(statement), definition: statement }]
    : [];
}

// A function without a body is an overload of the one that follows it.
const isDeclareOrOverload = (statement: ts.Statement) =>
  hasModifier(statement, ts.SyntaxKind.DeclareKeyword) ||
  (ts.isFunctionDeclaration(statement) && statement.body === undefined);

const variablesIn = (statement: ts.VariableStatement): Declaration[] =>
  statement.declarationList.declarations.flatMap(({ name, initializer }) =>
    boundNames(name).map((bound) => ({ name: bound, definition: initializer })),
  );

// `export default a` only exports a, which is counted where it's declared.
const isDefaultValue = (statement: ts.Statement) =>
  ts.isExportAssignment(statement) && !ts.isIdentifier(statement.expression);

const isFunctionClassOrEnum = (statement: ts.Statement) =>
  ts.isFunctionDeclaration(statement) ||
  ts.isClassDeclaration(statement) ||
  ts.isEnumDeclaration(statement);

const nameOf = ({ name }: ts.DeclarationStatement) => name?.text ?? 'default';

// Functions that all lead back to each other would import in a circle if they
// were split.
function callEachOther(declarations: Declaration[]): boolean {
  if (!declarations.every(isFunction)) return false;
  const namesUsedByEach = new Map(
    declarations.map(({ name, definition }) => [name, namesUsed(definition)]),
  );
  return declarations.every(({ name }) => {
    const reached = reachableFrom(name, namesUsedByEach);
    return declarations.every((other) => reached.has(other.name));
  });
}

const isFunction = (
  declaration: Declaration,
): declaration is Required<Declaration> =>
  declaration.definition !== undefined &&
  (ts.isFunctionDeclaration(declaration.definition) ||
    ts.isArrowFunction(declaration.definition) ||
    ts.isFunctionExpression(declaration.definition));

function reachableFrom(
  start: string,
  namesUsedByEach: Map<string, Set<string>>,
): Set<string> {
  const reached = new Set([start]);
  // The loop also visits names added while it runs.
  for (const name of reached) {
    namesUsedByEach.get(name)?.forEach((used) => reached.add(used));
  }
  return reached;
}

function namesUsed(root: ts.Node): Set<string> {
  const names = new Set<string>();
  const visit = (node: ts.Node): void => {
    if (ts.isTypeNode(node)) return;
    if (ts.isIdentifier(node)) names.add(node.text);
    if (ts.isPropertyAccessExpression(node)) return visit(node.expression);
    if (ts.isPropertyAssignment(node)) return visit(node.initializer);
    ts.forEachChild(node, visit);
  };
  visit(root);
  return names;
}
