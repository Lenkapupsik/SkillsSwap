import users from '../../../public/db/users.json';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CardCatalog } from './CardCatalog';
import type { TCategory, TUser } from '../../shared/lib/types';
import { Button } from '../../shared/ui/Button/Button';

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

const mockUser: Partial<TUser> = {
  id: '100',
  name: 'Иван',
  gender: 'Мужской',
  birthdate: new Date('1992-05-14'),
  town: mockTown,
  avatar: '/db/avatars/avatar-man-12.jpg',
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

// Преобразуем данные из JSON в массив TUser (если структура совпадает)
const mockUsers = users as unknown as TUser[];
const typedUsers = [mockUser, ...mockUsers] as TUser[];

const meta: Meta<typeof CardCatalog> = {
  title: 'Widgets/CardCatalog',
  component: CardCatalog,
  parameters: {
    layout: 'centered',
    viewport: {
      viewports: {
        responsive: {
          name: 'Responsive',
          styles: {
            width: '100%',
            height: '100vh'
          }
        }
      },
      defaultViewport: 'responsive'
    },
    docs: {
      canvas: {
        layout: 'fullscreen'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: 'radio',
      options: ['horizontal', 'vertical'],
      description: 'Направление отображения карточек'
    },
    title: {
      control: 'text',
      description: 'Заголовок каталога'
    },
    isInfinite: {
      control: 'boolean',
      description: 'Включить бесконечную прокрутку'
    }
  }
};

export default meta;
type Story = StoryObj<typeof CardCatalog>;

const handleDetails = (userId: string) => {
  console.log('Открыть профиль пользователя:', userId);
};

const handleFavorite = (userId: string) => {
  console.log('Переключить избранное для пользователя:', userId);
};

export const Default: Story = {
  args: {
    title: 'Каталог пользователей',
    direction: 'vertical',
    isInfinite: false,
    users: typedUsers,
    onDetails: handleDetails,
    onFavorite: handleFavorite
  }
};

export const WithViewAllAndNoScroll: Story = {
  args: {
    title: 'Пользователи',
    direction: 'vertical',
    isInfinite: false,
    users: typedUsers,
    onDetails: handleDetails,
    onFavorite: handleFavorite,
    initialItemCount: 3,
    children: <Button> Смотреть все </Button>
  }
};

export const InfiniteVerticalScroll: Story = {
  args: {
    title: 'Бесконечная прокрутка (вертикаль)',
    direction: 'vertical',
    isInfinite: true,
    users: typedUsers,
    onDetails: handleDetails,
    onFavorite: handleFavorite,
    initialItemCount: 3
  },
  render: (args) => (
    <div style={{height: '368px'}}>
      <CardCatalog {...args} />
    </div>
  )
};

export const HorizontalWithInfinte: Story = {
  args: {
    title: 'Горизонтальный каталог',
    direction: 'horizontal',
    isInfinite: true,
    users: typedUsers,
    onDetails: handleDetails,
    onFavorite: handleFavorite,
    initialItemCount: 3
  },
  render: (args) => <CardCatalog {...args} />
};

export const HorizontalNoInfinite: Story = {
  args: {
    title: 'Горизонтальный каталог',
    direction: 'horizontal',
    isInfinite: false,
    users: typedUsers,
    onDetails: handleDetails,
    onFavorite: handleFavorite,
    initialItemCount: 3
  },
  render: (args) => <CardCatalog {...args} />
};
