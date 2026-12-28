import { ErrorMessage } from '../ErrorMessage/ErrorMessage';

export function BoardSettingsLoadError() {
  return <ErrorMessage>Couldn't load all the settings, try again</ErrorMessage>;
}
