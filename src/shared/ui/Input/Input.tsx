import {
  type ChangeEvent,
  type InputHTMLAttributes,
  type MouseEvent,
  type ReactNode,
  useId
} from 'react';
import clsx from 'clsx';
import styles from './Input.module.css';

const DefaultEyeIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
  >
    <path
      d='M1 12C2.73 7.61 7 4.5 12 4.5C17 4.5 21.27 7.61 23 12C21.27 16.39 17 19.5 12 19.5C7 19.5 2.73 16.39 1 12Z'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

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
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = message ? `${inputId}-message` : undefined;

  const resolvedRightButtonIcon =
    rightButtonIcon === undefined ? (
      type === 'password' ? (
        <DefaultEyeIcon />
      ) : null
    ) : (
      rightButtonIcon
    );
  const resolvedRightButtonAriaLabel =
    rightButtonAriaLabel ??
    (type === 'password' ? 'Показать пароль' : undefined);

  const showRightButton =
    resolvedRightButtonIcon !== null && Boolean(onRightButtonClick);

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
        {showRightButton ? (
          <button
            type='button'
            className={styles.iconButton}
            onClick={(event) => onRightButtonClick?.(event)}
            aria-label={resolvedRightButtonAriaLabel}
          >
            {resolvedRightButtonIcon}
          </button>
        ) : null}
        {!showRightButton && rightIcon ? (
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
