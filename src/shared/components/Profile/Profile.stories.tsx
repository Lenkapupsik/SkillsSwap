import type { Meta, StoryObj } from '@storybook/react-vite'
import { Profile } from './Profile'

const meta: Meta<typeof Profile> = {
  title: 'shared/components/Profile',
  component: Profile,
  parameters: {
    layout: 'centered',
  },
}
export default meta

type Story = StoryObj<typeof Profile>

export const Default: Story = {
  args: {
    name: 'Мария',
    avatarUrl: '/db/avatars/avatar-women-1.jpg',
    hasUnreadNotifications: false,
    onNotificationClick: () => console.log('notification'),
    onFavouritesClick: () => console.log('favourites'),
    onProfileClick: () => console.log('profile'),
    onLogout: () => console.log('logout'),
  },
}

export const WithUnreadNotifications: Story = {
  args: {
    ...Default.args,
    hasUnreadNotifications: true,
  },
}