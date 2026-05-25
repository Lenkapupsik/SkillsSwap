export type TCategory = {
  id: number;
  label: string;
  name: string;
  url: string;
};

export type MessageStatus = 'read' | 'unread';

export type ProfileMessage = {
  id: string;
  senderId: string;
  recipientId: string;
  status: MessageStatus;
  title: string;
  message: string;
  createdAt: Date;
};
