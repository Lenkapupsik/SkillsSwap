import styles from './Logo.module.css';

type LogoProps = {
  href?: string;
};

export function Logo({ href = '/' }: LogoProps) {
  return (
    <a href={href} className={styles.logo} aria-label='SkillSwap'>
      <img src='/logo.svg' alt='' className={styles.image} />
      <span className={styles.text}>SkillSwap</span>
    </a>
  );
}
