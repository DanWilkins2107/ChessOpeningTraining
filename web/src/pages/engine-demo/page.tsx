import { MoveTreeEditor } from '../MoveTree/elements/MoveTreeEditor/MoveTreeEditor';

// PROTOTYPE: public demo of the Engine tab with stubbed engine data.
export function EngineDemo() {
  return (
    <MoveTreeEditor
      name="Italian Game"
      side="white"
      initialLine={['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5']}
      initialTab={1}
    />
  );
}
