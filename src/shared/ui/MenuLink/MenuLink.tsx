import type { ElementType } from 'react';
import { clsx } from 'clsx';
import styles from './MenuLink.module.css';

type MenuLink = {
  menuLinkHref: string;
  menuLinkText: string;
  menuLinkIcon?: ElementType;
  className?: string;
};

export const MenuLink = ({
  menuLinkHref,
  menuLinkText,
  menuLinkIcon: Icon,
  className
}: MenuLink) => {
  return (
    <a href={menuLinkHref} className={clsx(styles.link, className)}>
      {menuLinkText}
      {Icon && <Icon className={styles.icon} />}
    </a>
  );
};
