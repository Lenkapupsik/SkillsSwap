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

export type InputStatus = 'default' | 'error' | 'success';
type InputAppearance = 'default' | 'borderless';
type InputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'onChange' | 'value'
> & {
  value: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  onAreatextChange?: (event: ChangeEvent<HTMLTextAreaElement>) => void;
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
  textareaRef?: RefObject<HTMLTextAreaElement>;
  disabled?: boolean;
  variant?: 'text' | 'textarea';
};

export function Input({
  value,
  onChange,
  onAreatextChange,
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
  textareaRef,
  disabled = false,
  variant = 'text',
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = message ? `${inputId}-message` : undefined;

  const resolvedRightButtonAriaLabel =
    rightButtonAriaLabel ??
    (type === 'password' ? 'Показать пароль' : undefined);

  return (
    <div className={clsx(styles.root)}>
      {label ? (
        <label className={styles.label} htmlFor={inputId}>
          {label}
        </label>
      ) : null}

      {variant === 'text' && (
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
            className={clsx(styles.input, className)}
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
      )}

      {variant === 'textarea' && (
        <div
          className={clsx(
            styles.field,
            styles[appearance],
            styles[status],
            fieldClassName
          )}
        >
          <textarea
            ref={textareaRef}
            id={inputId}
            className={clsx(styles.textarea, className)}
            value={value}
            onChange={onAreatextChange}
            placeholder={placeholder}
            disabled={disabled}
            aria-describedby={messageId}
            aria-invalid={status === 'error' || undefined}
          />
        </div>
      )}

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
