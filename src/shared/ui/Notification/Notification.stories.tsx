import type { Meta, StoryObj } from '@storybook/react-vite'
import { Notification } from './Notification'

const meta: Meta<typeof Notification> = {
  title: 'Shared/Notification',
  component: Notification,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Notification>

export const Default: Story = {
  args: {
    text: 'Олег предлагает вам обмен',
    onClick: (e) => console.log('Перейти', e),
    onClose: (e) => console.log('Закрыть', e),
  },
}