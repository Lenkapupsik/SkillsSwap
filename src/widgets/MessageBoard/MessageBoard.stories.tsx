import type { Meta, StoryObj } from '@storybook/react-vite';
import { MessageBoard } from './MessageBoard';
import type { TProfileMessage } from '../../shared/lib/types';
import { Modal } from '../../shared/ui/Modal/Modal';
import { useState } from 'react';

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
  title: 'Widgets/MessageBoard',
  component: MessageBoard,
  parameters: {
    layout: 'center'
  }
} satisfies Meta<typeof MessageBoard>;

export default meta;

type Story = StoryObj<typeof MessageBoard>;

const render = () => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <Modal
      withOverlay={true}
      position='topRight'
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      closeOnEsc={true}
      closeOnOverlay={true}
      bordered={true}
    >
      <MessageBoard
        messages={messages}
        onModalClose={() => {}}
        onClear={() => {}}
        onReadAll={() => {}}
        onRead={() => {}}
      />
    </Modal>
  );
};

export const Default: Story = {
  render: render
};
