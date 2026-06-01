import clsx from 'clsx';
import { NavLink, useLocation, type To } from 'react-router-dom';
import styles from './MenuLink.module.css';

type MenuLinkProps = {
  to: To;
  label: string;
  Icon?: React.ReactNode;
  className?: string;
  classNameIcon?: string;
};

export const MenuLink = ({
  to,
  label,
  Icon,
  className,
  classNameIcon
}: MenuLinkProps) => {
  const locationState = useLocation();
  return (
    <NavLink
      to={to}
      state={{ background: locationState }}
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
