import clsx from 'clsx';

import styles from './Tag.module.css';

export type TagVariant =
  | 'languages'
  | 'business'
  | 'health'
  | 'art'
  | 'home'
  | 'education'
  | 'other';

type TagProps = {
  label: string;
  variant: TagVariant;
  className?: string;
};

export function Tag({ label, variant, className }: TagProps) {
  return (
    <span className={clsx(styles.tag, styles[variant], className)}>
      {label}
    </span>
  );
}