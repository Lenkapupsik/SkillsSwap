export type TCategories =
  | 'languages'
  | 'business'
  | 'health'
  | 'art'
  | 'home'
  | 'education'
  | 'other';

export type MessageStatus = 'read' | 'unread';

export type MessageType = 'offered' | 'accepted';

export type ProfileMessage = {
  id: string;
  senderId: string;
  recipientId: string;
  status: MessageStatus;
  type: MessageType;
  message: string;
  createdAt: Date;
};
