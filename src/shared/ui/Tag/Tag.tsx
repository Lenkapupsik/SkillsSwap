import clsx from 'clsx';

import type { TCategory } from '../../lib/types';

import styles from './Tag.module.css';

type TagProps = {
  category: Pick<TCategory, 'label' | 'name'>;
  className?: string;
};

export function Tag({
  category,
  className
}: TagProps) {
  return (
    <span
      className={clsx(
        styles.tag,
        styles[category.name],
        className
      )}
    >
      {category.label}
    </span>
  );
}
