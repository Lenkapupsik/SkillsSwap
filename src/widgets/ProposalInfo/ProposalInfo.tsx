import type { ReactNode } from 'react';

import { Button } from '../../shared/ui/Button/Button';

import styles from './ProposalInfo.module.css';

type ProposalInfoProps = {
  icon: ReactNode;
  label: string;
  message: string;
  onSubmit: () => void;
};

export function ProposalInfo({
  icon,
  label,
  message,
  onSubmit
}: ProposalInfoProps) {
  return (
    <div className={styles.content}>
      <div className={styles.icon}>
        {icon}
      </div>

      <div className={styles.textBlock}>
        <h2 className={styles.label}>
          {label}
        </h2>

        <p className={styles.message}>
          {message}
        </p>
      </div>

      <Button
        className={styles.button}
        onClick={onSubmit}
      >
        Готово
      </Button>
    </div>
  );
}
