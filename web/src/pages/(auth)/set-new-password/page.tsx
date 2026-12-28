import { useNavigate } from 'react-router-dom';
import { FORGOT_PASSWORD_ROUTE_PATH } from '../forgot-password/router.constants';
import { newPasswordErrorMessage } from '../../../shared/newPasswordErrorMessage/newPasswordErrorMessage';
import { NewPasswordForm } from '../../../shared/NewPasswordForm/NewPasswordForm';
import { NewPasswordFormLoading } from '../../../shared/NewPasswordForm/elements/NewPasswordFormLoading/NewPasswordFormLoading';
import { PageCard } from '../../../shared/PageCard/PageCard';
import { PageCardLink } from '../../../shared/PageCardLink/PageCardLink';
import { useUser } from '../../../shared/useUser/useUser';
import { supabase } from '../../../supabase';

export function SetNewPassword() {
  const user = useUser();
  const navigate = useNavigate();

  async function save(password: string) {
    const { error } = await supabase.auth.updateUser({ password });
    if (error) return newPasswordErrorMessage(error);
    await navigate('/', { replace: true });
  }

  return (
    <PageCard heading="Set new password">
      {user === undefined && <NewPasswordFormLoading />}
      {user === null && (
        <>
          <p>That reset link is invalid or has expired</p>
          <PageCardLink to={FORGOT_PASSWORD_ROUTE_PATH}>
            Request a new link
          </PageCardLink>
        </>
      )}
      {user && <NewPasswordForm save={save} />}
    </PageCard>
  );
}
