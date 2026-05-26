import clsx from 'clsx';
// import { MenuLink } from '';
import { Logo } from '../../ui/Logo/Logo';
import styles from './Footer.module.css';

type FooteeLink = {
  label: string;
  to?: string;
  disabled?: boolean;
};

type FooterProps = {
  className?: string;
};

const footerLinks: FooteeLink[] = [
  { label: 'О проекте', to: '/about' },
  { label: 'Все навыки', to: '/skills' },
  { label: 'Контакты', disabled: true },
  { label: 'Блог', disabled: true },
  { label: 'Политика конфиденциальности', disabled: true },
  { label: 'Пользовательское соглашение', disabled: true }
];

export const Footer = ({ className }: FooterProps) => {
  return (
    <footer className={clsx(styles.footer, className)}>
      <Logo href='/' />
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
                <a href={link.to} className={styles.navLink}>
                  {link.label}
                </a> //TODO: заменить на MenuLink:
                // <MenuLink
                //   to={link.to!}
                //   label={link.label}
                //   className={styles.navLink}
                // />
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
