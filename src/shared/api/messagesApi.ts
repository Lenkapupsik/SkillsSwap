import type { TProfileMessage } from '../../shared/lib/types';
import messages, {
  saveMessage,
  clearMessages,
  getMessagesByRecipientId,
  markMessageAsRead
} from '../../entities/messages/messages';
import { delay } from '../lib/delay';

const delayTime = 3000;

export const getMessagesApi = () => {
  return new Promise<TProfileMessage[]>((resolve, reject) => {
    delay(delayTime).then(() => {
      if (messages) resolve(messages);
      reject('Messages not found');
    });
  });
};

export const saveMessageApi = (message: TProfileMessage) => {
  return new Promise<TProfileMessage[]>((resolve, reject) => {
    delay(delayTime).then(() => {
      const messages = saveMessage(message);
      if (messages) resolve(messages);
      reject('Message not saved');
    });
  });
};

export const getMessagesByUserIdApi = (userId: string) => {
  return new Promise<TProfileMessage[]>((resolve, reject) => {
    delay(delayTime).then(() => {
      const messages = getMessagesByRecipientId(userId);
      if (messages) resolve(messages);
      reject('Messages for user not found');
    });
  });
};

export const markMessageAsReadApi = (messageId: string) => {
  return new Promise<TProfileMessage[]>((resolve, reject) => {
    delay(delayTime).then(() => {
      const messages = markMessageAsRead(messageId);
      if (messages) resolve(messages);
      reject('Message not marked as read');
    });
  });
};

export const clearMessagesApi = (userId: string) => {
  return new Promise<TProfileMessage[]>((resolve, reject) => {
    delay(delayTime).then(() => {
      const messages = clearMessages(userId);
      if (messages) resolve(messages);
      reject('Messages not cleared');
    });
  });
};
