// src/widgets/FiltersPanel/FiltersPanel.stories.tsx

import type { Meta, StoryObj } from '@storybook/react-vite';
import { FiltersPanel } from './FiltersPanel';
import { useFilters } from './UseFilters';
import type { TCategory, TSubcategory, TTown, TUser } from '../../shared/lib/types';

const mockCategories: TCategory[] = [
  { id: 'cat-1', name: 'Бизнес и карьера', label: 'business', url: '/business' },
  { id: 'cat-2', name: 'Иностранные языки', label: 'languages', url: '/languages' },
  { id: 'cat-3', name: 'Дом и уют', label: 'home', url: '/home' },
  { id: 'cat-4', name: 'Творчество и искусство', label: 'art', url: '/art' },
  { id: 'cat-5', name: 'Образование и развитие', label: 'education', url: '/education' },
  { id: 'cat-6', name: 'Здоровье и лайфстайл', label: 'health', url: '/health' },
  { id: 'cat-7', name: 'Спорт и фитнес', label: 'sport', url: '/sport' },
];

const mockSubcategories: TSubcategory[] = [
  { id: 'sub-1', name: 'Управление командой', category: mockCategories[0] },
  { id: 'sub-2', name: 'Маркетинг и реклама', category: mockCategories[0] },
  { id: 'sub-3', name: 'Продажи и переговоры', category: mockCategories[0] },
  { id: 'sub-9', name: 'Английский', category: mockCategories[1] },
  { id: 'sub-10', name: 'Французский', category: mockCategories[1] },
  { id: 'sub-22', name: 'Рисование и иллюстрация', category: mockCategories[3] },
  { id: 'sub-23', name: 'Фотография', category: mockCategories[3] },
  { id: 'sub-24', name: 'Видеомонтаж', category: mockCategories[3] },
  { id: 'sub-25', name: 'Музыка и звук', category: mockCategories[3] },
  { id: 'sub-33', name: 'Скорочтение', category: mockCategories[4] },
  { id: 'sub-36', name: 'Йога и медитация', category: mockCategories[5] },
];

const mockTowns: TTown[] = [
  { id: 'town-1', name: 'Санкт-Петербург' },
  { id: 'town-2', name: 'Кемерово' },
  { id: 'town-3', name: 'Сочи' },
  { id: 'town-4', name: 'Краснодар' },
  { id: 'town-5', name: 'Красноярск' },
  { id: 'town-11', name: 'Екатеринбург' },
  { id: 'town-12', name: 'Новосибирск' },
  { id: 'town-13', name: 'Казань' },
  { id: 'town-14', name: 'Москва' },
];

const emptyUsers: TUser[] = [];

const meta: Meta<typeof FiltersPanel> = {
  title: 'widgets/FiltersPanel',
  component: FiltersPanel,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof FiltersPanel>;

export const Default: Story = {
  render: () => {
    const FiltersPanelWithState = () => {
      const {
        filters,
        setSkillType,
        setGender,
        toggleCity,
        toggleSkill,
        resetFilters,
        activeFiltersCount,
      } = useFilters(emptyUsers);

      return (
        <div style={{ padding: '20px', background: '#f5f7f2', minHeight: '100vh' }}>
          <FiltersPanel
            categories={mockCategories}
            subcategories={mockSubcategories}
            towns={mockTowns}
            filters={filters}
            onSkillTypeChange={setSkillType}
            onGenderChange={setGender}
            onCityToggle={toggleCity}
            onSkillToggle={toggleSkill}
            onReset={resetFilters}
            activeFiltersCount={activeFiltersCount}
          />
        </div>
      );
    };

    return <FiltersPanelWithState />;
  },
};