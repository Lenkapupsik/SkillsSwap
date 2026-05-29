import type { TProfileMessage } from '../../shared/lib/types';
import messages, {
  saveMessage,
  clearMessages,
  getMessagesByRecipientId,
  markMessageAsRead
} from '../../entities/messages/messages';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const delayTime = 3000;

export const getMessagesApi = () => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      if (messages) {
        resolve(messages);
      } else {
        reject('error');
      }
    });
  });
};

export const saveMessageApi = (message: TProfileMessage) => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      const newMessageId = saveMessage(message);
      if (newMessageId) {
        resolve(newMessageId);
      } else {
        reject('error');
      }
    });
  });
};

export const getMessagesByUserIdApi = (userId: string) => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      const message = getMessagesByRecipientId(userId);
      if (message) {
        resolve(message);
      } else {
        reject('error');
      }
    });
  });
};

export const markMessageAsReadApi = (messageId: string) => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      const userId = markMessageAsRead(messageId);
      if (userId) {
        resolve(userId);
      } else {
        reject('error');
      }
    });
  });
};

export const clearMessagesApi = (userId: string) => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      const response = clearMessages(userId);
      if (response) {
        resolve(response);
      } else {
        reject('error');
      }
    });
  });
};
