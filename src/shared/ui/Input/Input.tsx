import { type ChangeEvent, type InputHTMLAttributes, useId } from 'react';
import styles from './Input.module.css';

type InputVariant = 'default' | 'search';
type InputStatus = 'default' | 'error' | 'success';
type InputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'value'
> & {
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  message?: string;
  variant?: InputVariant;
  status?: InputStatus;
  className?: string;
};

export function Input({
  value,
  onChange,
  label,
  placeholder,
  message,
  variant = 'default',
  status = 'default',
  className = '',
  id,
  type = 'text',
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = message ? `${inputId}-message` : undefined;

  const isSearch = variant === 'search';
  const isPassword = type === 'password';

  return (
    <div className={`${styles.root} ${className}`}>
      {label ? (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      ) : null}

      <div
        className={[
          styles.field,
          styles[variant],
          variant === 'default' ? styles[status] : ''
        ].join(' ')}
      >
        {isSearch ? (
          <span className={styles.leftIcon}>
            <img src='/search.svg' alt='' />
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
        {isPassword ? (
          <button
            type='button'
            className={styles.iconButton}
            aria-label='Показать пароль'
          >
            <img src='/eye.svg' alt='' />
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
