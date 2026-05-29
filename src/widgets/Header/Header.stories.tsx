import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';

import { Header } from './Header';
import users from '../../../public/db/users.json';

const meta = {
  title: 'Widgets/Header',
  component: Header,
  parameters: {
    layout: 'fullscreen'
  },
  decorators: [
    (Story) => (
      <MemoryRouter initialEntries={['/']}>
        <Story />
      </MemoryRouter>
    )
  ],
  args: {
    onCloseClick: () => {}
  }
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;

const mockUser = {
  name: users[4].name,
  avatar: users[4].avatar
};

export const LoggedIn: Story = {
  args: {
    variant: 'default',
    isLoggedIn: true,
    currentUser: mockUser
  }
};

export const LoggedOut: Story = {
  args: {
    variant: 'auth',
    isLoggedIn: false
  }
};

export const AuthPage: Story = {
  args: {
    variant: 'authPage'
  }
};
