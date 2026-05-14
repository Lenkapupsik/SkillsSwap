import styles from './Logo.module.css';

export function Logo() {
  return (
    <a href='/' className={styles.logo} aria-label='SkillSwap'>
      <img src='/logo.svg' alt='SkillSwap' className={styles.image} />
    </a>
  );
}
