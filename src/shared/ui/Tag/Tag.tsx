import clsx from 'clsx';

import type { TSubcategory } from '../../lib/types';

import styles from './Tag.module.css';

type TagProps = {
  category: Pick<TSubcategory, 'name' | 'category'>;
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
        styles[category.category.name],
        className
      )}
    >
      {category.name}
    </span>
  );
}
