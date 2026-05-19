import clsx from 'clsx';

import type { TCategories } from '../../lib/types';

import styles from './Tag.module.css';

type TagProps = {
  label: string;
  variant: TCategories;
  className?: string;
};

export function Tag({ label, variant, className }: TagProps) {
  return <span className={clsx(styles.tag, styles[variant], className)}>{label}</span>;
}