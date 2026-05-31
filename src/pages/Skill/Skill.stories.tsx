import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { SkillPage } from './Skill';
import store from '../../app/store';

const mockSkill = {
  id: '1',
  name: 'Игра на барабанах',
  description: 'Привет! Я играю на барабанах уже больше 10 лет — от репетиций в гараже до выступлений на сцене c живыми группами. Научу основам техники (и как не отбить себе пальцы), играть любимые ритмы и разбирать песни, импровизировать и звучать уверенно даже без паритуры',
  subCategory: {
    id: '1',
    name: 'Музыка и звук',
    category: { id: '1', name: 'creativity', label: 'Творчество и искусство', url: '/creativity' }
  },
  images: [
    '../../../public/db/images/management-1.jpg',
    '../../../public/db/images/management-2.jpg',
    '../../../public/db/images/management-3.jpg',
    '../../../public/db/images/management-4.jpg',
    '../../../public/db/images/management-5.jpg'
  ]
};

const mockAuthor = {
  id: '1',
  name: 'Иван',
  gender: 'male',
  birthdate: new Date('1990-01-01'),
  town: { id: '1', name: 'Санкт-Петербург' },
  skill: mockSkill,
  subcategories: [
    { id: '2', name: 'Тайм менеджмент', category: { id: '2', name: 'business', label: 'Бизнес', url: '/business' } },
    { id: '3', name: 'Медитация', category: { id: '3', name: 'health', label: 'Здоровье', url: '/health' } }
  ],
  createdAt: new Date(),
  avatar: '/db/avatars/avatar-man-9.jpg',
  email: '',
  password: '',
  likes: ['1', '2']
};

const meta: Meta<typeof SkillPage> = {
  title: 'Pages/Skill',
  component: SkillPage,
  decorators: [
    (Story) => (
      <Provider store={store}>
        <MemoryRouter>
          <Story />
        </MemoryRouter>
      </Provider>
    )
  ]
};

export default meta;
type Story = StoryObj<typeof SkillPage>;

export const Default: Story = {
  args: {
    skill: mockSkill,
    author: mockAuthor,
    similarUsers: [mockAuthor, mockAuthor, mockAuthor, mockAuthor, mockAuthor, mockAuthor, mockAuthor, mockAuthor],
  }
};
