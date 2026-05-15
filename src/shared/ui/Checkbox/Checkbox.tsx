import styles from './Checkbox.module.css';

type CheckboxProps = {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  variant?: 'category' | 'subcategory';
};

export function Checkbox({
  checked = false,
  onChange,
  variant = 'subcategory',
}: CheckboxProps) {
  return (
    <label className={styles.checkbox}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        className={styles.input}
      />
      <span className={`${styles.box} ${checked ? styles.checked : ''}`}>
        {checked && (
          <span className={styles.icon}>
            {variant === 'category' ? '−' : '✓'}
          </span>
        )}
      </span>
    </label>
  );
}