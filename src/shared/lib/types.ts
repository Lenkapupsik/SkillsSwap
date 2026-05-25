export type TCategories =
  | 'languages'
  | 'business'
  | 'health'
  | 'art'
  | 'home'
  | 'education'
  | 'other';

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
