export const STEPS = [
  { id: 'welcome', name: 'Welcome' },
  { id: 'pick', name: 'Pick' },
  { id: 'build', name: 'Build' },
  { id: 'train', name: 'Train' },
  { id: 'done', name: 'Keep it' },
] as const;

export type StepId = (typeof STEPS)[number]['id'];
