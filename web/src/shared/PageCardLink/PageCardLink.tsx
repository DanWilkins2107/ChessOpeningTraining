import { Link } from 'react-router-dom';
import './PageCardLink.css';

type PageCardLinkProps = { to: string; children: string };

export function PageCardLink({ to, children }: PageCardLinkProps) {
  return (
    <Link to={to} className="page-card-link">
      {children}
    </Link>
  );
}
