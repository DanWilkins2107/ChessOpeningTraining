import { MoveTreeEditor } from '../MoveTreeEditor/MoveTreeEditor';
import { MoveTreeNotFound } from '../MoveTreeNotFound/MoveTreeNotFound';
import { useMoveTree } from '../useMoveTree/useMoveTree';
import './MoveTreeDetails.css';

export function MoveTreeDetails({ moveTreeId }: { moveTreeId: string }) {
  const moveTree = useMoveTree(moveTreeId);
  if (moveTree === null) return <MoveTreeNotFound />;

  return <MoveTreeEditor name={moveTree.name} side={moveTree.side} />;
}
