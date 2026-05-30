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
  return new Promise<TProfileMessage[]>(() => {
    delay(delayTime).then(() => {
      if (messages) return Object.values(messages);
      throw new Error('Messages not found');
    });
  });
};

export const saveMessageApi = (message: TProfileMessage) => {
  return new Promise<TProfileMessage[]>(() => {
    delay(delayTime).then(() => {
      const messages = saveMessage(message);
      if (messages) return messages;
      throw new Error('Message not saved');
    });
  });
};

export const getMessagesByUserIdApi = (userId: string) => {
  return new Promise<TProfileMessage[]>(() => {
    delay(delayTime).then(() => {
      const messages = getMessagesByRecipientId(userId);
      if (messages) return messages;
      throw new Error('Messages for user not found');
    });
  });
};

export const markMessageAsReadApi = (messageId: string) => {
  return new Promise<TProfileMessage[]>(() => {
    delay(delayTime).then(() => {
      const messages = markMessageAsRead(messageId);
      if (messages) return messages;
      throw new Error('Message not marked as read');
    });
  });
};

export const clearMessagesApi = (userId: string) => {
  return new Promise<TProfileMessage[]>(() => {
    delay(delayTime).then(() => {
      const messages = clearMessages(userId);
      if (messages) return messages;
      throw new Error('Messages not cleared');
    });
  });
};
