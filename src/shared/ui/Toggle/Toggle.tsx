import clsx from 'clsx';

import styles from './Toggle.module.css';
import { Sun, Moon } from '../../assets/icons';

type ToggleProps = {
  isToggled: boolean;
  onClick: () => void;
  disabled?: boolean;
  label?: string;
  className?: string;
  variant?: 'switch' | 'icon' | 'theme';
};

export function Toggle({
  isToggled,
  onClick,
  disabled = false,
  label,
  className,
  variant = 'switch'
}: ToggleProps) {
  return (
    <button
      className={clsx(
        variant === 'switch' ? styles.toggle : styles.iconToggle,
        isToggled && styles.toggled,
        className
      )}
      type='button'
      onClick={onClick}
      disabled={disabled}
      aria-pressed={isToggled}
      aria-label={label}
    >
      {variant === 'switch' ? (
        <span className={styles.thumb} />
      ) : variant === 'theme' ? (
        isToggled ? (
          <Sun />
        ) : (
          <Moon />
        )
      ) : (
        <svg
          width='22'
          height='20'
          viewBox='0 0 22 20'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            d='M6.5 1C3.46244 1 1 3.46245 1 6.5C1 12 7.5 17 11 18.1631C14.5 17 21 12 21 6.5C21 3.46245 18.5375 1 15.5 1C13.6398 1 11.9953 1.92345 11 3.3369C10.0047 1.92345 8.36015 1 6.5 1Z'
            fill={isToggled ? '#ABD27A' : 'transparent'}
            stroke={isToggled ? 'none' : '#253017'}
            stroke-width='2'
            stroke-linecap='round'
            stroke-linejoin='round'
          />
        </svg>
      )}
    </button>
  );
}
