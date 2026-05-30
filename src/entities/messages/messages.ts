import type { TNewMessage, TProfileMessage } from '../../shared/lib/types';
import { v4 as uuidv4 } from 'uuid';

const messages: TProfileMessage[] = [];

export function saveMessage(message: TNewMessage): TProfileMessage {
  const newMessage: TProfileMessage = {
    ...message,
    id: uuidv4(),
    status: 'unread',
    createdAt: new Date()
  };
  messages.push(newMessage);
  return newMessage;
}

export function getMessagesByRecipientId(userId: string): TProfileMessage[] {
  return messages.filter((message) => message.recipientId === userId);
}

export function getMessagesBySenderId(userId: string): TProfileMessage[] {
  return messages.filter((message) => message.senderId === userId);
}

export function markMessageAsRead(messageId: string) {
  const message = messages.find((message) => message.id === messageId);
  if (message) {
    message.status = 'read';
  }
  return message;
}
export function clearMessages(userId: string): string {
  messages.forEach((message) => {
    if (message.senderId !== userId && message.status === 'read') {
      messages.splice(messages.indexOf(message), 1);
    }
  });
  return userId;
}

export function readAllMessages(userId: string): string {
  messages.forEach((message) => {
    if (message.recipientId === userId && message.status === 'unread') {
      message.status = 'read';
    }
  });
  return userId;
}

export default messages;
