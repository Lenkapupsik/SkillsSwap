import type { Meta, StoryObj } from '@storybook/react-vite';
import { UserCard } from './UserCard';
import type { TUser, TCategory } from '../../lib/types';

const meta: Meta<typeof UserCard> = {
  title: 'shared/UserCard',
  component: UserCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof UserCard>;

const mockCategory: TCategory = {
  id: 'cat-1',
  name: 'art',
  label: 'Творчество и искусство',
  url: '/db/icons/palette.svg',
};

const mockTown = {
  id: 'town-1',
  name: 'Санкт-Петербург',
};

const mockUser: Partial<TUser> = {
  id: '1',
  name: 'Иван',
  gender: 'Мужской',
  birthdate: new Date('1992-05-14'),
  town: mockTown,
  avatar: '/db/avatars/avatar-man-12.jpg',
  description: 'Привет! Люблю ритм, кофе по утрам и людей, которые не боятся пробовать новое',
  skill: {
    id: 'skill-1',
    name: 'Игра на барабанах',
    description: 'Учу играть на барабанах',
    subCategory: {
      id: 'sub-1',
      name: 'Музыка',
      category: mockCategory,
    },
    images: [],
  },
  subcategories: [
    {
      id: 'sub-2',
      name: 'Тайм менеджмент',
      category: { id: 'cat-2', name: 'business', label: 'Бизнес', url: '' },
    },
    {
      id: 'sub-3',
      name: 'Медитация',
      category: { id: 'cat-3', name: 'health', label: 'Здоровье', url: '' },
    },
  ],
};

export const Compact: Story = {
  args: {
    user: mockUser,
    isFavorite: false,
    onFavorite: (id) => console.log('Избранное', id),
    onDetails: (id) => console.log('Подробнее', id),
    variant: 'compact',
  },
};

export const CompactWithFavorite: Story = {
  args: {
    user: mockUser,
    isFavorite: true,
    onFavorite: (id) => console.log('Избранное', id),
    onDetails: (id) => console.log('Подробнее', id),
    variant: 'compact',
  },
};

export const CompactWithCounter: Story = {
  args: {
    user: {
      ...mockUser,
      name: 'Анна',
      birthdate: new Date('1998-11-02'),
      avatar: '/db/avatars/avatar-women-1.jpg',
      town: { id: 'town-2', name: 'Москва' },
      subcategories: [
        { id: 'sub-4', name: 'Йога', category: { id: 'cat-3', name: 'health', label: 'Здоровье', url: '' } },
        { id: 'sub-5', name: 'Рисование', category: { id: 'cat-1', name: 'art', label: 'Творчество', url: '' } },
        { id: 'sub-6', name: 'Танцы', category: { id: 'cat-1', name: 'art', label: 'Творчество', url: '' } },
        { id: 'sub-7', name: 'Испанский', category: { id: 'cat-4', name: 'languages', label: 'Языки', url: '' } },
        { id: 'sub-8', name: 'Китайский', category: { id: 'cat-4', name: 'languages', label: 'Языки', url: '' } },
      ],
    },
    isFavorite: false,
    variant: 'compact',
  },
};

export const Detailed: Story = {
  args: {
    user: mockUser,
    variant: 'detailed',
  },
};