import { NavLink } from 'react-router-dom';
import styles from './Logo.module.css';
import clsx from 'clsx';

type LogoProps = {
  to: string;
};

export function Logo({ to }: LogoProps) {
  return (
    <NavLink to={to} className={clsx(styles.logo)} aria-label='SkillSwap' style={{backgroundColor: 'transparent'}}>
      <img src='/logo.svg' alt='' className={styles.image} />
      <span className={styles.text}>SkillSwap</span>
    </NavLink>
  );
}
