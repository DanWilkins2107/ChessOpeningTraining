import { STEPS } from '../../../../shared/steps/steps.constants';

export const stepIn = (params: URLSearchParams) =>
  STEPS.find(({ id }) => id === params.get('step'))?.id ?? 'welcome';
