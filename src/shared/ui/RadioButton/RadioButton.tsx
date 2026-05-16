import styles from './RadioButton.module.css';

type RadioButtonProps = {
  id: string;
  name: string;
  value: string;
  label: string;
  isSelected: boolean;
  onChange: (value: string) => void;
};

export function RadioButton({
  id,
  name,
  value,
  label,
  isSelected,
  onChange
}: RadioButtonProps) {
  return (
    <label className={styles.radioButton} htmlFor={id}>
      <input
        className={styles.input}
        type='radio'
        id={id}
        name={name}
        value={value}
        checked={isSelected}
        onChange={() => onChange(value)}
      />
      <span className={styles.control} />
      <span className={styles.label}>{label}</span>
    </label>
  );
}