import type { Meta, StoryObj } from '@storybook/react';

import { Message } from './Message';

const meta = {
  title: 'shared/Message',
  component: Message,
  tags: ['autodocs'],
  argTypes: {
    date: {
      control: 'text'
    },
    onButtonClick: {
      action: 'button clicked'
    }
  },
  args: {
    title: 'Николай принял ваш обмен',
    text: 'Перейдите в профиль, чтобы обсудить детали',
    date: 'сегодня',
    buttonText: 'Перейти',
    onButtonClick: () => {}
  }
} satisfies Meta<typeof Message>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Unread: Story = {};

export const Read: Story = {
  args: {
    title: 'Олег предлагает вам обмен',
    text: 'Примите обмен, чтобы обсудить детали',
    date: 'вчера',
    onButtonClick: undefined
  }
};
