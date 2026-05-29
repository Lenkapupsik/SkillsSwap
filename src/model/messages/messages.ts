import type { TProfileMessage } from '../../shared/lib/types';

const messages: TProfileMessage[] = [];

export function addMessage(message: TProfileMessage) {
  messages.push(message);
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
}
export function clearMessages(userId: string) {
  messages.forEach((message) => {
    if (message.senderId !== userId && message.status === 'read') {
      messages.splice(messages.indexOf(message), 1);
    }
  });
}

export function readAllMessages(userId: string) {
  messages.forEach((message) => {
    if (message.recipientId === userId && message.status === 'unread') {
      message.status = 'read';
    }
  });
}
