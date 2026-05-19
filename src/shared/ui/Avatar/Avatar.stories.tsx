import type { Meta, StoryObj } from '@storybook/react';
import { Avatar } from './Avatar';

const meta: Meta<typeof Avatar> = {
  title: 'shared/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'radio',
      options: ['small', 'large'],
      description: 'Размер аватара: small = 48px, large = 100px',
    },
    src: {
      control: 'text',
      description: 'URL изображения (по умолчанию /db/avatars/avatar-man-12.jpg)',
    },
    alt: {
      control: 'text',
      description: 'Альтернативный текст',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

// Аватар маленького размера (шапка)
export const Small: Story = {
  args: {
    size: 'small',
    src: '/db/avatars/avatar-man-12.jpg',
    alt: 'User avatar small',
  },
};

// Аватар большого размера (карточка)
export const Large: Story = {
  args: {
    size: 'large',
    src: '/db/avatars/avatar-man-12.jpg',
    alt: 'User avatar large',
  },
};


// Без указания src (используется дефолтный аватар)
export const DefaultImage: Story = {
  args: {
    size: 'large',
  },
};

// сравнения размеров
export const SizeComparison: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
      <Avatar size="small" src="/db/avatars/avatar-man-12.jpg" alt="small" />
      <Avatar size="large" src="/db/avatars/avatar-man-12.jpg" alt="large" />
    </div>
  ),
};