import clsx from 'clsx';
import { NavLink } from 'react-router-dom';
import styles from './MenuLink.module.css';

type MenuLinkProps = {
  to: string;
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
  return (
    <NavLink to={to} className={clsx(styles.link, className)}>
      {label}
      {Icon && (
        <span className={clsx(styles.nav_link_icon, classNameIcon)}>
          {Icon}
        </span>
      )}
    </NavLink>
  );
};
