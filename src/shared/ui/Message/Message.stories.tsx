import type { Meta, StoryObj } from '@storybook/react-vite';

import type { TProfileMessage } from '../../lib/types';
import { Message } from './Message';

const handleButtonClick = () => {};

const unreadMessage: TProfileMessage = {
  id: '1',
  senderId: 'user-1',
  recipientId: 'user-2',
  status: 'unread',
  title: 'Николай принял ваш обмен',
  message: 'Перейдите в профиль, чтобы обсудить детали',
  createdAt: new Date()
};

const readMessage: TProfileMessage = {
  id: '2',
  senderId: 'user-3',
  recipientId: 'user-2',
  status: 'read',
  title: 'Олег предлагает вам обмен',
  message: 'Примите обмен, чтобы обсудить детали',
  createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
};

const meta = {
  title: 'shared/Message',
  component: Message,
  tags: ['autodocs'],
  args: {
    message: unreadMessage,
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
    onButtonClick: undefined
  }
};
