// src/shared/ui/UserCard/UserCard.stories.tsx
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

// 1. Компактная версия
export const Compact: Story = {
  args: {
    name: 'Иван',
    city: 'Санкт-Петербург',
    age: 34,
    avatarSrc: '/db/avatars/avatar-man-12.jpg',
    teachSkills: [{ name: 'Игра на барабанах', category: 'Творчество и искусство' }],
    learnSkills: [
      { name: 'Тайм менеджмент', category: 'Бизнес и карьера' },
      { name: 'Медитация', category: 'Здоровье и лайфстайл' },
    ],
    isFavorite: false,
    onFavorite: () => console.log('Избранное'),
    onDetails: () => console.log('Подробнее'),
    variant: 'compact',
  },
};

// 2. Компактная версия с нажатым сердцем
export const CompactWithFavorite: Story = {
  args: {
    name: 'Иван',
    city: 'Санкт-Петербург',
    age: 34,
    avatarSrc: '/db/avatars/avatar-man-12.jpg',
    teachSkills: [{ name: 'Игра на барабанах', category: 'Творчество и искусство' }],
    learnSkills: [
      { name: 'Тайм менеджмент', category: 'Бизнес и карьера' },
      { name: 'Медитация', category: 'Здоровье и лайфстайл' },
    ],
    isFavorite: true,
    onFavorite: () => console.log('Избранное'),
    onDetails: () => console.log('Подробнее'),
    variant: 'compact',
  },
};

// 3. Компактная версия со счетчиком
export const CompactWithCounter: Story = {
  args: {
    name: 'Анна',
    city: 'Москва',
    age: 28,
    avatarSrc: '/db/avatars/avatar-women-1.jpg',
    teachSkills: [{ name: 'Английский язык', category: 'Иностранные языки' }],
    learnSkills: [
      { name: 'Йога', category: 'Здоровье и лайфстайл' },
      { name: 'Медитация', category: 'Здоровье и лайфстайл' },
      { name: 'Рисование', category: 'Творчество и искусство' },
      { name: 'Танцы', category: 'Творчество и искусство' },
      { name: 'Испанский', category: 'Иностранные языки' },
    ],
    isFavorite: false,
    onFavorite: () => console.log('Избранное'),
    onDetails: () => console.log('Подробнее'),
    variant: 'compact',
  },
};

// 4. Подробная версия
export const Detailed: Story = {
  args: {
    name: 'Иван',
    city: 'Санкт-Петербург',
    age: 34,
    avatarSrc: '/db/avatars/avatar-man-12.jpg',
    description: 'Привет! Люблю ритм, кофе по утрам и людей, которые не боятся пробовать новое',
    teachSkills: [{ name: 'Английский язык', category: 'Иностранные языки' }],
    learnSkills: [
      { name: 'Тайм менеджмент', category: 'Бизнес и карьера' },
      { name: 'Медитация', category: 'Здоровье и лайфстайл' },
    ],
    variant: 'detailed',
  },
};