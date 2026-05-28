import type { TProfileMessage } from '../../shared/lib/types';
import { Button } from '../../shared/ui/Button/Button';
import { Message } from '../../shared/ui/Message/Message';
import { Modal } from '../../shared/ui/Modal/Modal';
import styles from './MessageBoard.module.css';

type MessageBoardProps = {
  messages: TProfileMessage[];
  onModalClose: () => void;
  onReadAll: () => void;
  onClear: () => void;
  onRead: (id: string) => void;
};

export function MessageBoard({
  messages,
  onModalClose,
  onClear,
  onReadAll,
  onRead
}: MessageBoardProps) {
  const newMessages = messages.filter((message) => message.status === 'unread');
  const oldMessages = messages.filter((message) => message.status === 'read');

  return (
    <Modal
      withOverlay={true}
      position='topRight'
      isOpen
      onClose={onModalClose}
      closeOnEsc={true}
      closeOnOverlay={true}
      bordered={true}
    >
      <div className={styles.message_board_container}>
        <div className={styles.message_board_messages_container}>
          <div className={styles.message_board_messages_header}>
            <h2 className={styles.message_board_messages_header_title}>
              Новые уведомления
            </h2>
            <Button
              type='button'
              onClick={onReadAll}
              variant='ghost'
              className={styles.button}
            >
              Прочитать все
            </Button>
          </div>
          <div className={styles.message_board_messages_content}>
            {newMessages.map((message) => (
              <Message
                key={message.id}
                message={message}
                buttonText='Перейти'
                onButtonClick={onRead}
              />
            ))}
          </div>
        </div>
        <div className={styles.message_board_messages_container}>
          <div className={styles.message_board_messages_header}>
            <h2 className={styles.message_board_messages_header_title}>
              Просмотренные
            </h2>
            <Button
              type='button'
              onClick={onClear}
              variant='ghost'
              className={styles.button}
            >
              Очистить
            </Button>
          </div>
          <div className={styles.message_board_messages_content}>
            {oldMessages.map((message) => (
              <Message
                key={message.id}
                message={message}
                buttonText='Перейти'
                onButtonClick={onRead}
              />
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
}
