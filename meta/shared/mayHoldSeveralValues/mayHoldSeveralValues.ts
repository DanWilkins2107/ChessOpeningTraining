const CONSTANTS = /\.constants\.ts$/;
const META = /^((web|supabase)\/)?meta\//;
const TEST_HELPER_FOLDER = 'tests-shared';

export const mayHoldSeveralValues = (file: string) =>
  CONSTANTS.test(file) ||
  META.test(file) ||
  file.split('/').includes(TEST_HELPER_FOLDER);
