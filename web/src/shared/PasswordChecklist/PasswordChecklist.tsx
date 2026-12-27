import { passwordRules } from '../passwordRules/passwordRules';
import { Reveal } from '../Reveal/Reveal';
import { usePasswordFocused } from './elements/usePasswordFocused/usePasswordFocused';
import './PasswordChecklist.css';

type PasswordChecklistProps = {
  password: string;
};

export function PasswordChecklist({ password }: PasswordChecklistProps) {
  const open = usePasswordFocused();

  return (
    <div className="password-checklist-reveal">
      <Reveal open={open}>
        <div>
          <ul className="password-checklist" aria-label="Password needs">
            {passwordRules.map(({ label, met }) =>
              met(password) ? (
                <li key={label} className="password-rule password-rule-met">
                  {label}
                  <span className="password-rule-state"> (done)</span>
                </li>
              ) : (
                <li key={label} className="password-rule">
                  {label}
                </li>
              ),
            )}
          </ul>
        </div>
      </Reveal>
    </div>
  );
}
