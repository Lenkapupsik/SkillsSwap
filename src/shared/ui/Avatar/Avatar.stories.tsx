import type { Meta, StoryObj } from '@storybook/react-vite';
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
      options: ['small', 'large', 'xlarge'],
      description: 'small: 48px, large: 100px, xlarge: 244px',
    },
    src: {
      control: 'text',
      description: 'URL изображения',
    },
    alt: {
      control: 'text',
    },
    onClick: {
      action: 'clicked',
      description: 'Колбэк клика (для small/large – клик по аватару, для xlarge – по кнопке загрузки)',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const Small: Story = {
  args: {
    size: 'small',
    src: '/db/avatars/avatar-man-12.jpg',
    alt: 'Small avatar',
    onClick: () => console.log('Small avatar clicked'),
  },
};

export const Large: Story = {
  args: {
    size: 'large',
    src: '/db/avatars/avatar-man-12.jpg',
    alt: 'Large avatar',
    onClick: () => console.log('Large avatar clicked'),
  },
};

export const XLargeWithButton: Story = {
  args: {
    size: 'xlarge',
    src: '/db/avatars/avatar-man-12.jpg',
    alt: 'XLarge avatar with upload button',
    onClick: () => console.log('Upload button clicked'),
  },
};

export const SizeComparison: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '40px', alignItems: 'center', flexWrap: 'wrap' }}>
      <Avatar size="small" src="/db/avatars/avatar-man-12.jpg" alt="small" />
      <Avatar size="large" src="/db/avatars/avatar-man-12.jpg" alt="large" />
      <Avatar size="xlarge" src="/db/avatars/avatar-man-12.jpg" alt="xlarge" onClick={() => alert('Upload')} />
    </div>
  ),
};