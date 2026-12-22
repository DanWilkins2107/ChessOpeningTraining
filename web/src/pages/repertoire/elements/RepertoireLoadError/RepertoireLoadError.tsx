import { ErrorMessage } from '../../../../shared/ErrorMessage/ErrorMessage';
import { RepertoireHeader } from '../RepertoireHeader/RepertoireHeader';

export function RepertoireLoadError() {
  return (
    <>
      <RepertoireHeader />
      <ErrorMessage>Couldn't load your repertoire</ErrorMessage>
    </>
  );
}
