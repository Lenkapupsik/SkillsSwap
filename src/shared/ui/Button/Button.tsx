import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEvent,
  ReactNode
} from 'react';
import { Link, type To } from 'react-router-dom';

import styles from './Button.module.css';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'ghost'
  | 'link';

type ButtonBaseProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  disabled?: boolean;
};

type ButtonAsButtonProps = ButtonBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
  };

type ButtonAsLinkProps = ButtonBaseProps &
  Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    'href' | 'children' | 'className'
  > & {
    to: To;
    replace?: boolean;
    state?: unknown;
    type?: never;
  };

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export function Button(props: ButtonProps) {
  const {
    children,
    variant = 'primary',
    className = '',
    disabled = false
  } = props;

  const buttonClassName = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(' ');

  if ('to' in props && props.to !== undefined) {
    const {
      to,
      replace,
      state,
      children: _children,
      variant: _variant,
      className: _className,
      disabled: _disabled,
      onClick,
      tabIndex,
      ...linkProps
    } = props;

    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      if (disabled) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      onClick?.(event);
    };

    return (
      <Link
        {...linkProps}
        to={to}
        replace={replace}
        state={state}
        className={buttonClassName}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : tabIndex}
        onClick={handleClick}
      >
        {children}
      </Link>
    );
  }

  const {
    children: _children,
    variant: _variant,
    className: _className,
    disabled: _disabled,
    type = 'button',
    ...buttonProps
  } = props;

  return (
    <button
      {...buttonProps}
      className={buttonClassName}
      type={type}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
