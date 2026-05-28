import type { Meta, StoryObj } from '@storybook/react';
import { CardCatalog } from './CardCatalog';
import type { TUser } from '../../shared/lib/types';
import React from 'react';

const meta: Meta<typeof CardCatalog> = {
  title: 'Widgets/CardCatalog',
  component: CardCatalog,
  tags: ['autodocs'],
  decorators: [
    (Story) => (

      <div style={{ padding: '40px', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof CardCatalog>;

const mockUsers: TUser[] = [
  {
    id: '1',
    name: 'Анна',
    gender: 'female',
    birthdate: new Date('1998-05-14'),
    town: { id: '1', name: 'Санкт-Петербург' },
    avatar: 'https://i.pravatar.cc/150?img=49',
    createdAt: new Date(),
    favorite: [],
    description: 'Привет! Изучаю языки.',
    email: 'anna@test.com',
    password: 'password123',
    skill: {
      id: '2',
      name: 'Английский язык',
      description: 'Разговорный английский',
      images: [],
      subCategory: {
        id: 'sub-1',
        name: 'Языки',
        category: { id: 'cat-1', name: 'Edu', label: 'Образование', url: '/edu' }
      }
    },
    subcategories: [
      { id: 'sub-22', name: 'Тайм-менеджмент', category: { id: 'cat-2', name: 'Biz', label: 'Бизнес', url: '/biz' } },
      { id: 'sub-27', name: 'Медитация', category: { id: 'cat-3', name: 'Health', label: 'Здоровье', url: '/health' } }
    ]
  },
  {
    id: '2',
    name: 'Максим',
    gender: 'male',
    birthdate: new Date('1995-03-20'),
    town: { id: '11', name: 'Москва' },
    avatar: 'https://i.pravatar.cc/150?img=12',
    createdAt: new Date(),
    favorite: [],
    description: 'Привет всем!',
    email: 'max@test.com',
    password: 'password123',
    skill: {
      id: '1',
      name: 'Бизнес-план',
      description: 'Анализ стартапов',
      images: [],
      subCategory: {
        id: 'sub-2',
        name: 'Бизнес',
        category: { id: 'cat-2', name: 'Biz', label: 'Бизнес', url: '/biz' }
      }
    },
    subcategories: [
      { id: 'sub-27', name: 'Медитация', category: { id: 'cat-3', name: 'Health', label: 'Здоровье', url: '/health' } }
    ]
  },
  {
    id: '3',
    name: 'Екатерина',
    gender: 'female',
    birthdate: new Date('2001-09-21'),
    town: { id: '3', name: 'Казань' },
    avatar: 'https://i.pravatar.cc/150?img=26',
    createdAt: new Date(),
    favorite: [],
    description: 'Творческая личность.',
    email: 'katya@test.com',
    password: 'password123',
    skill: {
      id: '3',
      name: 'Игра на барабанах',
      description: 'Чувство ритма',
      images: [],
      subCategory: {
        id: 'sub-3',
        name: 'Музыка',
        category: { id: 'cat-4', name: 'Art', label: 'Творчество', url: '/art' }
      }
    },
    subcategories: [
      { id: 'sub-22', name: 'Тайм-менеджмент', category: { id: 'cat-2', name: 'Biz', label: 'Бизнес', url: '/biz' } }
    ]
  },
  {
    id: '4',
    name: 'Илья',
    gender: 'male',
    birthdate: new Date('1996-01-17'),
    town: { id: '4', name: 'Новосибирск' },
    avatar: 'https://i.pravatar.cc/150?img=8',
    createdAt: new Date(),
    favorite: [],
    description: 'Люблю анализировать.',
    email: 'ilya@test.com',
    password: 'password123',
    skill: {
      id: '4',
      name: 'Управление рисками',
      description: 'Аналитика',
      images: [],
      subCategory: {
        id: 'sub-2',
        name: 'Бизнес',
        category: { id: 'cat-2', name: 'Biz', label: 'Бизнес', url: '/biz' }
      }
    },
    subcategories: []
  }
];

export const DefaultLimited: Story = {
  args: {
    title: 'Популярное',
    isInfinite: false,
    items: mockUsers,
    children: (
      <button 
        style={{ 
          padding: '8px 16px', 
          borderRadius: '20px', 
          border: '1px solid #1a1a1a', 
          background: 'transparent', 
          color: '#1a1a1a', 
          cursor: 'pointer',
          fontSize: '14px',
          fontWeight: 600
        }}
      >
        Смотреть все &gt;
      </button>
    )
  },
};

export const InfiniteGrid: Story = {
  args: {
    title: 'Рекомендуем',
    isInfinite: true,
    items: mockUsers,
  },
};