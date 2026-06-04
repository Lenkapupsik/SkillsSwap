import clsx from 'clsx';
import { MenuLink } from '../../shared/ui/MenuLink/MenuLink';
import { Logo } from '../../shared/ui/Logo/Logo';
import styles from './FooterInterface.module.css';
import routes from '../../app/routes';

export type FooterLink = {
  label: string;
  to?: string;
  disabled?: boolean;
  withLocation?: boolean;
};

type FooterProps = {
  className?: string;
  footerLinks: FooterLink[];
};

export const FooterInterface = ({ className, footerLinks }: FooterProps) => {
  return (
    <footer className={clsx(styles.footer, className)}>
      <div className={styles.logoWrap}>
        <Logo to={routes.home} />
      </div>
      <nav className={styles.nav} aria-label='Навигация в футере'>
        <ul className={styles.navList}>
          {footerLinks.map((link) => (
            <li key={link.label} className={styles.navItem}>
              {link.disabled ? (
                <span
                  className={clsx(styles.navLink, styles.disabled)}
                  aria-disabled='true'
                >
                  {link.label}
                </span>
              ) : (
                <MenuLink
                  to={link.to!}
                  label={link.label}
                  className={styles.navLink}
                  withLocation={link.withLocation}
                />
              )}
            </li>
          ))}
        </ul>
      </nav>
      <small className={styles.copy}>
        SkillSwap — <time dateTime='2025'>2025</time>
      </small>
    </footer>
  );
};
