import type { TProfileMessage } from '../../shared/lib/types';
import messages, {
  addMessage,
  clearMessages,
  getMessagesByRecipientId,
  markMessageAsRead
} from '../messages/messages';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const getMessagesApi = () => {
  return new Promise((resolve, reject) => {
    delay(3000).then(() => {
      if (messages) {
        resolve(messages);
      } else {
        reject('error');
      }
    });
  });
};

export const addMessageApi = (message: TProfileMessage) => {
  return new Promise((resolve, reject) => {
    delay(3000).then(() => {
      const newMessageId = addMessage(message);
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
    delay(3000).then(() => {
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
    delay(3000).then(() => {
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
    delay(3000).then(() => {
      const response = clearMessages(userId);
      if (response) {
        resolve(response);
      } else {
        reject('error');
      }
    });
  });
};
