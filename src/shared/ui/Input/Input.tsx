import { type ChangeEvent, type InputHTMLAttributes, useId } from 'react';
import styles from './Input.module.css';

type InputStatus = 'default' | 'error' | 'success';
type InputAppearance = 'default' | 'borderless';

type InputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'value'
> & {
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  message?: string;
  status?: InputStatus;
  appearance?: InputAppearance;
  className?: string;
  leftIcon?: React.ReactNode;
  rightButtonIcon?: React.ReactNode;
  onRightButtonClick?: () => void;
  rightButtonAriaLabel?: string;
};

export function Input({
  value,
  onChange,
  label,
  placeholder,
  message,
  status = 'default',
  appearance = 'default',
  className = '',
  id,
  type = 'text',
  leftIcon,
  rightButtonIcon,
  onRightButtonClick,
  rightButtonAriaLabel,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = message ? `${inputId}-message` : undefined;

  const hasRightButton =
    Boolean(rightButtonIcon) &&
    Boolean(onRightButtonClick) &&
    Boolean(rightButtonAriaLabel);

  return (
    <div className={`${styles.root} ${className}`}>
      {label ? (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      ) : null}

      <div
        className={[styles.field, styles[appearance], styles[status]].join(' ')}
      >
        {leftIcon ? (
          <span className={styles.leftIcon} aria-hidden='true'>
            {leftIcon}
          </span>
        ) : null}

        <input
          id={inputId}
          className={styles.input}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          aria-describedby={messageId}
          aria-invalid={status === 'error' || undefined}
          {...props}
        />

        {hasRightButton ? (
          <button
            type='button'
            className={styles.iconButton}
            onClick={onRightButtonClick}
            aria-label={rightButtonAriaLabel}
          >
            {rightButtonIcon}
          </button>
        ) : null}
      </div>

      {message ? (
        <p
          id={messageId}
          className={[
            styles.message,
            status === 'error' ? styles.errorMessage : '',
            status === 'success' ? styles.successMessage : ''
          ].join(' ')}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
