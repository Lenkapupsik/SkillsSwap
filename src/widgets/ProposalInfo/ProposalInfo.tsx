import type { ReactNode } from 'react';

import styles from './ProposalInfo.module.css';

type ProposalInfoProps = {
  icon: ReactNode;
  label: string;
  message: string;
  children: ReactNode;
};

export function ProposalInfo({
  icon,
  label,
  message,
  children,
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

      <div className={styles.buttons}>
        {children}
      </div>
    </div>
  );
}
