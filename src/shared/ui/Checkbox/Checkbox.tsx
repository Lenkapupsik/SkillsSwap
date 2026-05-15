import styles from './Checkbox.module.css';

type CheckboxProps = {
  isChecked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
};

export function Checkbox({ isChecked, onChange, label }: CheckboxProps) {
  return (
    <label className={styles.checkbox}>
      <input
        type="checkbox"
        checked={isChecked}
        onChange={(e) => onChange(e.target.checked)}
        className={styles.input}
      />
      <span className={styles.box} />
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
}