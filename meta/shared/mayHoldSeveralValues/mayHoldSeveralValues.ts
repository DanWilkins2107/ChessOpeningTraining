// Constants files group related values; test helpers and meta gates hold
// several functions by design.
const CONSTANTS = /\.constants\.ts$/;
const META = /^((web|supabase)\/)?meta\//;
const TEST_HELPER_FOLDER = 'tests-shared';

export const mayHoldSeveralValues = (file: string) =>
  CONSTANTS.test(file) ||
  META.test(file) ||
  file.split('/').includes(TEST_HELPER_FOLDER);
