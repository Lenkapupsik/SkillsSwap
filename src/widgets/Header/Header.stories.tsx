import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';

import { Header } from './Header';
import users from '../../../public/db/users.json';
import type { TUser } from '../../shared/lib/types';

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
    onCloseClick: () => {},
    searchValue: '',
    onSearchChange: () => {}
  }
} satisfies Meta<typeof Header>;

export default meta;

type Story = StoryObj<typeof meta>;

type HeaderUser = Pick<TUser, 'name' | 'avatar'>;

const mockUser: HeaderUser = {
  name: users[4].name,
  avatar: users[4].avatar
};

export const LoggedIn: Story = {
  render: (args) => {
    const [searchValue, setSearchValue] = useState('');

    return (
      <Header
        {...args}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />
    );
  },
  args: {
    variant: 'default',
    isLoggedIn: true,
    currentUser: mockUser
  }
};

export const LoggedOut: Story = {
  render: (args) => {
    const [searchValue, setSearchValue] = useState('');

    return (
      <Header
        {...args}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />
    );
  },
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
