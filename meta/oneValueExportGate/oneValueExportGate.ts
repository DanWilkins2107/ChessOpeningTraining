import ts from 'typescript';

// Constants files group related values; test helpers and meta gates export
// several functions by design.
const CONSTANTS = /\.constants\.ts$/;
const META = /^((web|supabase)\/)?meta\//;
const TEST_HELPER_FOLDER = 'tests-shared';

export function oneValueExportProblems(file: string, text: string): string[] {
  if (isExempt(file)) return [];
  const names = valueExports(file, text);
  if (names.length < 2) return [];
  return [
    ` exports ${names.join(', ')} — split it so each file exports one value (type exports are fine)`,
  ];
}

const isExempt = (file: string) =>
  CONSTANTS.test(file) ||
  META.test(file) ||
  file.split('/').includes(TEST_HELPER_FOLDER);

function valueExports(file: string, text: string): string[] {
  const source = ts.createSourceFile(file, text, ts.ScriptTarget.Latest);
  const localTypes = new Set(
    source.statements
      .filter(isTypeDeclaration)
      .map((statement) => statement.name.text),
  );
  return source.statements.flatMap((statement) =>
    statementValueExports(statement, localTypes),
  );
}

function statementValueExports(
  statement: ts.Statement,
  localTypes: Set<string>,
): string[] {
  if (ts.isExportDeclaration(statement)) {
    return listedValueExports(statement, localTypes);
  }
  if (ts.isExportAssignment(statement)) return ['default'];
  if (!hasModifier(statement, ts.SyntaxKind.ExportKeyword)) return [];
  return declaredValueExports(statement);
}

function declaredValueExports(statement: ts.Statement): string[] {
  if (isTypeDeclaration(statement)) return [];
  if (hasModifier(statement, ts.SyntaxKind.DeclareKeyword)) return [];
  if (ts.isVariableStatement(statement)) {
    return statement.declarationList.declarations.flatMap((declaration) =>
      boundNames(declaration.name),
    );
  }
  // as-reason: an exported statement that isn't a variable statement is a
  // named (or default) declaration such as a function, class or enum.
  return [(statement as ts.DeclarationStatement).name?.text ?? 'default'];
}

function listedValueExports(
  statement: ts.ExportDeclaration,
  localTypes: Set<string>,
): string[] {
  if (statement.isTypeOnly) return [];
  const clause = statement.exportClause;
  if (clause === undefined) return ['*'];
  if (ts.isNamespaceExport(clause)) return [clause.name.text];
  const reexport = statement.moduleSpecifier !== undefined;
  return clause.elements
    .filter((element) => !element.isTypeOnly)
    .filter(
      (element) =>
        reexport ||
        !localTypes.has((element.propertyName ?? element.name).text),
    )
    .map((element) => element.name.text);
}

// `export const { a, b } = c` exports both a and b.
function boundNames(name: ts.BindingName): string[] {
  if (ts.isIdentifier(name)) return [name.text];
  return name.elements.flatMap((element) =>
    ts.isOmittedExpression(element) ? [] : boundNames(element.name),
  );
}

const isTypeDeclaration = (
  statement: ts.Statement,
): statement is ts.InterfaceDeclaration | ts.TypeAliasDeclaration =>
  ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement);

const hasModifier = (statement: ts.Statement, kind: ts.SyntaxKind) =>
  ts.canHaveModifiers(statement) &&
  (ts.getModifiers(statement) ?? []).some((modifier) => modifier.kind === kind);
