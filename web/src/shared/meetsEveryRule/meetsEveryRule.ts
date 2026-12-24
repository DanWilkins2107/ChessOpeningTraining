import { passwordRules } from '../passwordRules/passwordRules';

export const meetsEveryRule = (password: string) =>
  passwordRules.every(({ met }) => met(password));
