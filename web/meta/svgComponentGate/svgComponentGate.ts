import ts from 'typescript';
import { isScannedModule } from '../componentPerFileGate/componentPerFileGate';
import type { ModuleSources } from '../lowestCommonFolderGate/lowestCommonFolderGate';

const HINT =
  'renders an <svg> inside other markup — move it into its own icon component whose root is the <svg>';

export function svgComponentProblems(sources: ModuleSources): string[] {
  return Object.entries(sources)
    .filter(([file]) => isScannedModule(file))
    .flatMap(([file, text]) => {
      const source = ts.createSourceFile(
        file,
        text,
        ts.ScriptTarget.Latest,
        true,
      );
      return nestedSvgs(source).map(
        (svg) => `${file}:${lineOf(svg, source)}: ${HINT}`,
      );
    });
}

function nestedSvgs(source: ts.SourceFile): ts.Node[] {
  const found: ts.Node[] = [];
  const visit = (node: ts.Node) => {
    if (isSvg(node) && !isRoot(node)) found.push(node);
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

function isSvg(node: ts.Node): boolean {
  if (ts.isJsxSelfClosingElement(node)) return isSvgTag(node.tagName);
  if (ts.isJsxElement(node)) return isSvgTag(node.openingElement.tagName);
  return false;
}

const isSvgTag = (tag: ts.JsxTagNameExpression) =>
  ts.isIdentifier(tag) && tag.text === 'svg';

// The <svg> is the whole of what a component returns: `return <svg>` or
// `() => <svg>`, optionally in parentheses.
function isRoot(node: ts.Node): boolean {
  let parent = node.parent;
  while (ts.isParenthesizedExpression(parent)) parent = parent.parent;
  return ts.isReturnStatement(parent) || ts.isArrowFunction(parent);
}

const lineOf = (node: ts.Node, source: ts.SourceFile) =>
  source.getLineAndCharacterOfPosition(node.getStart(source)).line + 1;
