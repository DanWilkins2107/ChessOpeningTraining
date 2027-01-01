import { useId } from 'react';
import { Link } from 'react-router-dom';
import { ACCOUNT_FEEDBACK_ROUTE_PATH } from '../../../../../../../../pages/account/feedback/router.constants';
import { ACCOUNT_ROUTE_PATH } from '../../../../../../../../pages/account/router.constants';
import { ChevronIcon } from '../../../../../../../../shared/ChevronIcon/ChevronIcon';
import './ProfileMenu.css';

export function ProfileMenu() {
  const id = useId();
  const close = () => document.getElementById(id)?.hidePopover();
  return (
    <>
      <button type="button" className="profile-menu-button" popoverTarget={id}>
        Account
        <ChevronIcon className="profile-menu-chevron" />
      </button>
      <div id={id} popover="auto" className="profile-menu">
        <Link to={ACCOUNT_ROUTE_PATH} onClick={close}>
          Account settings
        </Link>
        <Link to={ACCOUNT_FEEDBACK_ROUTE_PATH} onClick={close}>
          Suggest an improvement
        </Link>
      </div>
    </>
  );
}
