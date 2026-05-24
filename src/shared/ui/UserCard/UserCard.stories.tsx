import type { Meta, StoryObj } from '@storybook/react-vite';
import { UserCard } from './UserCard';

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

const mockUser = {
  id: 1,
  name: 'Иван',
  gender: 'Мужской',
  birthdate: '14.05.1992',
  townId: 1,
  avatar: '/db/avatars/avatar-man-12.jpg',
  description: 'Привет! Люблю ритм, кофе по утрам и людей, которые не боятся пробовать новое',
};

export const Compact: Story = {
  args: {
    user: mockUser,
    city: 'Санкт-Петербург',
    teachSkill: { id: 1, name: 'Игра на барабанах', category: 'art' },
    learnSkills: [
      { id: 2, name: 'Тайм менеджмент', category: 'business' },
      { id: 3, name: 'Медитация', category: 'health' },
    ],
    isFavorite: false,
    onFavorite: (id) => console.log('Избранное', id),
    onDetails: (id) => console.log('Подробнее', id),
    variant: 'compact',
  },
};

export const CompactWithFavorite: Story = {
  args: {
    user: mockUser,
    city: 'Санкт-Петербург',
    teachSkill: { id: 1, name: 'Игра на барабанах', category: 'art' },
    learnSkills: [
      { id: 2, name: 'Тайм менеджмент', category: 'business' },
      { id: 3, name: 'Медитация', category: 'health' },
    ],
    isFavorite: true,
    onFavorite: (id) => console.log('Избранное', id),
    onDetails: (id) => console.log('Подробнее', id),
    variant: 'compact',
  },
};

export const CompactWithCounter: Story = {
  args: {
    user: { ...mockUser, name: 'Анна', birthdate: '02.11.1998', avatar: '/db/avatars/avatar-women-1.jpg' },
    city: 'Москва',
    teachSkill: { id: 4, name: 'Английский язык', category: 'languages' },
    learnSkills: [
      { id: 5, name: 'Игра на барабанах', category: 'art' },
      { id: 6, name: 'Медитация', category: 'health' },
      { id: 7, name: 'Рисование', category: 'art' },
      { id: 8, name: 'Танцы', category: 'art' },
      { id: 9, name: 'Испанский', category: 'languages' },
    ],
    isFavorite: false,
    onFavorite: (id) => console.log('Избранное', id),
    onDetails: (id) => console.log('Подробнее', id),
    variant: 'compact',
  },
};

export const Detailed: Story = {
  args: {
    user: mockUser,
    city: 'Санкт-Петербург',
    teachSkill: { id: 4, name: 'Английский язык', category: 'languages' },
    learnSkills: [
      { id: 2, name: 'Тайм менеджмент', category: 'business' },
      { id: 3, name: 'Медитация', category: 'health' },
    ],
    variant: 'detailed',
  },
};