import {
  type ChangeEvent,
  type InputHTMLAttributes,
  type MouseEvent,
  type ReactNode,
  type RefObject,
  useId
} from 'react';
import clsx from 'clsx';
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
  fieldClassName?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  rightButtonIcon?: ReactNode | null;
  onRightButtonClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  rightButtonAriaLabel?: string;
  ref?: RefObject<HTMLInputElement>;
  disabled?: boolean;
};

export function Input({
  value,
  onChange,
  label,
  placeholder,
  message,
  status = 'default',
  appearance = 'default',
  className,
  fieldClassName,
  id,
  type = 'text',
  leftIcon,
  rightIcon,
  rightButtonIcon,
  onRightButtonClick,
  rightButtonAriaLabel,
  ref,
  disabled = false,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = message ? `${inputId}-message` : undefined;

  const resolvedRightButtonAriaLabel =
    rightButtonAriaLabel ??
    (type === 'password' ? 'Показать пароль' : undefined);

  return (
    <div className={clsx(styles.root, className)}>
      {label ? (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      ) : null}

      <div
        className={clsx(
          styles.field,
          styles[appearance],
          styles[status],
          fieldClassName
        )}
      >
        {leftIcon ? (
          <span className={styles.leftIcon} aria-hidden='true'>
            {leftIcon}
          </span>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          className={styles.input}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-describedby={messageId}
          aria-invalid={status === 'error' || undefined}
          {...props}
        />
        {rightButtonIcon && (
          <button
            type='button'
            className={styles.iconButton}
            onClick={(event) => onRightButtonClick?.(event)}
            aria-label={resolvedRightButtonAriaLabel}
          >
            {rightButtonIcon}
          </button>
        )}
        {!rightButtonIcon && rightIcon ? (
          <span className={styles.rightIcon} aria-hidden='true'>
            {rightIcon}
          </span>
        ) : null}
      </div>

      {message ? (
        <p
          id={messageId}
          className={clsx(styles.message, {
            [styles.errorMessage]: status === 'error',
            [styles.successMessage]: status === 'success'
          })}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
