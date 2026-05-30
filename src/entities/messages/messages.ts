import type { TNewMessage, TProfileMessage } from '../../shared/lib/types';
import { v4 as uuidv4 } from 'uuid';

const messages: TProfileMessage[] = [];

export function saveMessage(message: TNewMessage): TProfileMessage[] {
  const newMessage: TProfileMessage = {
    ...message,
    id: uuidv4(),
    status: 'unread',
    createdAt: new Date()
  };
  messages.push(newMessage);
  return getMessagesByRecipientId(newMessage.recipientId);
}

export function getMessagesByRecipientId(userId: string): TProfileMessage[] {
  return messages.filter((message) => message.recipientId === userId);
}

export function getMessagesBySenderId(userId: string): TProfileMessage[] {
  return messages.filter((message) => message.senderId === userId);
}

export function markMessageAsRead(messageId: string): TProfileMessage[] {
  const message = messages.find((message) => message.id === messageId);
  if (message) {
    message.status = 'read';
  }
  return getMessagesByRecipientId(message.recipientId);
}
export function clearMessages(userId: string): TProfileMessage[] {
  messages.forEach((message) => {
    if (message.senderId !== userId && message.status === 'read') {
      messages.splice(messages.indexOf(message), 1);
    }
  });
  return getMessagesByRecipientId(userId);
}

export default messages;
