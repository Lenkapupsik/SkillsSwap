import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';

import { HeaderInteface } from './HeaderInteface';
import type { TCategory, TUser } from '../../shared/lib/types';

const meta = {
  title: 'Widgets/HeaderInteface',
  component: HeaderInteface,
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
} satisfies Meta<typeof HeaderInteface>;

export default meta;

type Story = StoryObj<typeof meta>;

const mockCategory: TCategory = {
  id: 'cat-1',
  name: 'art',
  label: 'Творчество и искусство',
  url: '/db/icons/palette.svg'
};

const mockTown = {
  id: 'town-1',
  name: 'Санкт-Петербург'
};

const mockUser: TUser = {
  id: '100',
  name: 'Иван',
  gender: 'Мужской',
  birthdate: new Date('1992-05-14'),
  town: mockTown,
  avatar: '/db/avatars/avatar-man-12.jpg',
  email: '',
  password: '',
  createdAt: new Date(),
  description:
    'Привет! Люблю ритм, кофе по утрам и людей, которые не боятся пробовать новое',
  skill: {
    id: 'skill-1',
    name: 'Игра на барабанах',
    description: 'Учу играть на барабанах',
    subCategory: {
      id: 'sub-1',
      name: 'Музыка',
      category: mockCategory
    },
    images: []
  },
  subcategories: [
    {
      id: 'sub-2',
      name: 'Тайм менеджмент',
      category: { id: 'cat-2', name: 'business', label: 'Бизнес', url: '' }
    },
    {
      id: 'sub-3',
      name: 'Медитация',
      category: { id: 'cat-3', name: 'health', label: 'Здоровье', url: '' }
    }
  ]
};

export const LoggedIn: Story = {
  render: (args) => {
    const [searchValue, setSearchValue] = useState('');

    return (
      <HeaderInteface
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
      <HeaderInteface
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
