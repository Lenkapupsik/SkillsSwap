import clsx from 'clsx';
import styles from './Tag.module.css';

type TagProps = {
  label: string;
  categoryName: string;
  className?: string;
};

export function Tag({ label, categoryName, className }: TagProps) {
  return (
    <span className={clsx(styles.tag, styles[categoryName], className)}>
      {label}
    </span>
  );
}
