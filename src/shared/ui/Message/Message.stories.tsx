import type { Meta, StoryObj } from '@storybook/react-vite';

import type { ProfileMessage } from '../../lib/types';
import { Message } from './Message';

const handleButtonClick = () => {};

const unreadMessage: ProfileMessage = {
  id: '1',
  senderId: 'user-1',
  recipientId: 'user-2',
  status: 'unread',
  type: 'accepted',
  message: 'Перейдите в профиль, чтобы обсудить детали',
  createdAt: new Date()
};

const readMessage: ProfileMessage = {
  id: '2',
  senderId: 'user-3',
  recipientId: 'user-2',
  status: 'read',
  type: 'offered',
  message: 'Примите обмен, чтобы обсудить детали',
  createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
};

const meta = {
  title: 'shared/Message',
  component: Message,
  tags: ['autodocs'],
  args: {
    message: unreadMessage,
    title: 'Николай принял ваш обмен',
    buttonText: 'Перейти',
    onButtonClick: handleButtonClick
  }
} satisfies Meta<typeof Message>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Unread: Story = {};

export const Read: Story = {
  args: {
    message: readMessage,
    title: 'Олег предлагает вам обмен',
    onButtonClick: undefined
  }
};
