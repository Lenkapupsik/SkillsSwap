import type { Meta, StoryObj } from '@storybook/react-vite';
import { MessageBoard } from './MessageBoard';
import type { TProfileMessage } from '../../shared/lib/types';

const messages: TProfileMessage[] = [
  {
    id: '1',
    senderId: 'user-1',
    recipientId: 'user-2',
    status: 'unread',
    title: 'Николай принял ваш обмен',
    message: 'Перейдите в профиль, чтобы обсудить детали',
    createdAt: new Date()
  },
  {
    id: '2',
    senderId: 'user-3',
    recipientId: 'user-2',
    status: 'read',
    title: 'Олег предлагает вам обмен',
    message: 'Примите обмен, чтобы обсудить детали',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
  },
  {
    id: '3',
    senderId: 'user-3',
    recipientId: 'user-3',
    status: 'unread',
    title: 'Николай принял ваш обмен',
    message: 'Перейдите в профиль, чтобы обсудить детали',
    createdAt: new Date()
  },
  {
    id: '4',
    senderId: 'user-4',
    recipientId: 'user-4',
    status: 'read',
    title: 'Олег предлагает вам обмен',
    message: 'Примите обмен, чтобы обсудить детали',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
  }
];

const meta = {
  title: 'widgets/MessageBoard',
  component: MessageBoard,
  parameters: {
    layout: 'center'
  }
} satisfies Meta<typeof MessageBoard>;

export default meta;

type Story = StoryObj<typeof MessageBoard>;

export const Default: Story = {
  render: () => (
    <MessageBoard
      messages={messages}
      onModalClose={() => {}}
      onClear={() => {}}
      onReadAll={() => {}}
      onRead={() => {}}
    />
  )
};
