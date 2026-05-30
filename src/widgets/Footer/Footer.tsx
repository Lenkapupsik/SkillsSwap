import clsx from 'clsx';
import { MenuLink } from '../../shared/ui/MenuLink/MenuLink';
import { Logo } from '../../shared/ui/Logo/Logo';
import styles from './Footer.module.css';
import { routes } from '../../app/routes';

type FooterLink = {
  label: string;
  to?: string;
  disabled?: boolean;
};

type FooterProps = {
  className?: string;
};

const footerLinks: FooterLink[] = [
  { label: 'О проекте', to: routes.about },
  { label: 'Все навыки', to: routes.allSkills },
  { label: 'Контакты', disabled: true },
  { label: 'Блог', disabled: true },
  { label: 'Политика конфиденциальности', disabled: true },
  { label: 'Пользовательское соглашение', disabled: true }
];

export const Footer = ({ className }: FooterProps) => {
  return (
    <footer className={clsx(styles.footer, className)}>
      <div className={styles.logoWrap}>
        <Logo href='/' />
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
