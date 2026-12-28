import { IconButton } from '../../../../../../../../../../../../shared/IconButton/IconButton';
import { PencilIcon } from '../../../../../../../../../../../../shared/PencilIcon/PencilIcon';
import { useRefocus } from '../../../../../../../../../../../../shared/useRefocus/useRefocus';

type RenameButtonProps = {
  name: string;
  focus: boolean;
  onClick: () => void;
};

export function RenameButton({ name, focus, onClick }: RenameButtonProps) {
  const button = useRefocus(focus);
  return (
    <IconButton
      ref={button}
      label={`Rename ${name}`}
      title="Rename"
      onClick={onClick}
    >
      <PencilIcon />
    </IconButton>
  );
}
