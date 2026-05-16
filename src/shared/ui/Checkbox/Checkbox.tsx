import type { SyntheticEvent } from 'react';
import styles from './Checkbox.module.css';
import CheckboxEmpty from '@/assets/Checkbox/checkbox.svg?react';
import CheckboxDone from '@/assets/Checkbox/checkbox-done.svg?react';
import StateActive from '@/assets/Checkbox/StateActive.svg?react';

type CheckboxProps = {
  checked?: boolean;
  onChange?: (event: SyntheticEvent) => void;
  variant?: 'full' | 'partial';
  id?: string;
  label?: string;
};

export function Checkbox({
  checked = false,
  onChange,
  variant = 'full',
  id,
  label,
}: CheckboxProps) {
  const Icon = checked
    ? variant === 'partial'
      ? StateActive
      : CheckboxDone
    : CheckboxEmpty;

  return (
    <label htmlFor={id} className={styles.checkbox}>
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange?.(e)}
        className={styles.input}
      />
      <span className={`${styles.box} ${checked ? styles.checked : ''}`}>
        <Icon className={styles.icon} aria-hidden="true" />
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
}