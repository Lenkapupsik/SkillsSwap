import clsx from 'clsx';
import type { ReactNode } from 'react';

import { formatMessageDate } from '../../lib/formatMessageDate';
import type { TProfileMessage } from '../../lib/types';
import { Button } from '../Button/Button';
import styles from './Message.module.css';
import { Idea } from '../../assets/icons';

export type MessageProps = {
  message: Pick<
    TProfileMessage,
    'id' | 'status' | 'title' | 'message' | 'createdAt'
  >;
  buttonText?: string;
  icon?: ReactNode;
  className?: string;
  onButtonClick?: (id: string) => void;
};

export function Message({
  message,
  buttonText = 'Перейти',
  icon = <Idea />,
  className = '',
  onButtonClick
}: MessageProps) {
  const date = formatMessageDate(message.createdAt);
  const hasButton = message.status === 'unread' && onButtonClick;

  return (
    <article className={clsx(styles.message, className)}>
      <div className={styles.message_container}>
        <div className={styles.icon} aria-hidden='true'>
          {icon}
        </div>
        <div className={styles.content}>
                      <h3 className={styles.title}>{message.title}</h3>
            <p className={styles.text}>{message.message}</p>
        </div>
        <span className={styles.date}>{date}</span>
      </div>

      {hasButton && (
        <Button
          className={styles.button}
          variant='primary'
          onClick={() => onButtonClick(message.id)}
        >
          {buttonText}
        </Button>
      )}
    </article>
  );
}
