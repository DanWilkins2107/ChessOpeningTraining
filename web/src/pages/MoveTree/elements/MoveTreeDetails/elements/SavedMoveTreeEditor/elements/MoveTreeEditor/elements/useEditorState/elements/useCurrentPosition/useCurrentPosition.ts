import { useMemo } from 'react';
import { linePosition } from '../../../../../../../../../../../../shared/linePosition/linePosition';
import { currentLine } from '../../../../shared/currentLine/currentLine';
import type { EditorState } from '../../../../shared/EditorState/EditorState';

export function useCurrentPosition(
  { path, ply }: EditorState,
  startFen?: string | null,
) {
  const line = useMemo(() => currentLine({ path, ply }), [path, ply]);
  const position = useMemo(
    () => linePosition(line, startFen ?? undefined),
    [line, startFen],
  );
  return { line, position };
}
