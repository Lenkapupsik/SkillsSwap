import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';

import { UserCreation } from './UserCreation';
import newSkillSlice, { newSkillInitialState } from '../../features/skill/newSkillSlice';
import subCategoriesSlice from '../../features/skill/subCategoriesSlice';
import categoriesSlice from '../../features/skill/categoriesSlice';
import townSlice from '../../features/user/townSlice';
import authSlice from '../../features/auth/authSlice';

const mockCategories = [
  { id: '1', name: 'Бизнес и карьера', label: 'business', url: '/db/icons/briefcase.svg' },
  { id: '2', name: 'Иностранные языки', label: 'languages', url: '/db/icons/global.svg' },
  { id: '3', name: 'Дом и уют', label: 'home', url: '/db/icons/home.svg' },
  { id: '4', name: 'Творчество и искусство', label: 'art', url: '/db/icons/palette.svg' },
  { id: '5', name: 'Образование и развитие', label: 'education', url: '/db/icons/book.svg' },
  { id: '6', name: 'Здоровье и лайфстайл', label: 'health', url: '/db/icons/lifestyle.svg' },
];

const mockSubcategories = [
  { id: '1', name: 'Управление командой', category: mockCategories[0] },
  { id: '2', name: 'Маркетинг и реклама', category: mockCategories[0] },
  { id: '3', name: 'Продажи и переговоры', category: mockCategories[0] },
  { id: '9', name: 'Английский', category: mockCategories[1] },
  { id: '10', name: 'Французский', category: mockCategories[1] },
  { id: '22', name: 'Рисование и иллюстрация', category: mockCategories[3] },
  { id: '23', name: 'Фотография', category: mockCategories[3] },
  { id: '24', name: 'Видеомонтаж', category: mockCategories[3] },
  { id: '25', name: 'Музыка и звук', category: mockCategories[3] },
  { id: '33', name: 'Скорочтение', category: mockCategories[4] },
  { id: '36', name: 'Йога и медитация', category: mockCategories[5] },
];

const mockTowns = [
  { id: '1', name: 'Санкт-Петербург' },
  { id: '2', name: 'Кемерово' },
  { id: '3', name: 'Сочи' },
  { id: '4', name: 'Краснодар' },
  { id: '5', name: 'Красноярск' },
];

const createMockStore = () =>
  configureStore({
    reducer: {
      newSkill: newSkillSlice.reducer,
      categories: categoriesSlice.reducer,
      subCategories: subCategoriesSlice.reducer,
      towns: townSlice.reducer,
      authSlice: authSlice.reducer,
    },
    preloadedState: {
      newSkill: newSkillInitialState,
      categories: {
        categories: mockCategories,
        isLoading: false,
        error: null,
      },
      subCategories: {
        subCategories: mockSubcategories,
        isLoading: false,
        error: null,
      },
      towns: {
        towns: mockTowns,
        isLoading: false,
        error: null,
      },
    },
  });

const meta: Meta<typeof UserCreation> = {
  title: 'Pages/UserCreation',
  component: UserCreation,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => {
      const store = createMockStore();
      return (
        <Provider store={store}>
          <MemoryRouter initialEntries={['/create']}>
            <Story />
          </MemoryRouter>
        </Provider>
      );
    },
  ],
};

export default meta;
type Story = StoryObj<typeof UserCreation>;

export const Default: Story = {};
