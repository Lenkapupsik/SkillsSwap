import clsx from 'clsx';
import { NavLink, useLocation, type To } from 'react-router-dom';
import styles from './MenuLink.module.css';

type MenuLinkProps = {
  to: To;
  label: string;
  Icon?: React.ReactNode;
  className?: string;
  classNameIcon?: string;
  withLocation?: boolean;
};

export const MenuLink = ({
  to,
  label,
  Icon,
  className,
  classNameIcon,
  withLocation = false
}: MenuLinkProps) => {
  const locationState = useLocation();
  return (
    <NavLink
      to={to}
      state={withLocation ? { background: locationState } : null}
      className={({ isActive }) =>
        clsx(styles.link, className, isActive && styles.active)
      }
      aria-current={'page'}
    >
      {label}
      {Icon && (
        <span
          className={clsx(styles.nav_link_icon, classNameIcon)}
          aria-hidden='true'
        >
          {Icon}
        </span>
      )}
    </NavLink>
  );
};
