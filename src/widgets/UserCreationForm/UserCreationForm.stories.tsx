import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { UserCreationForm } from './UserCreationForm';
import type { TCategory, TSubcategory, TTown } from '../../shared/lib/types';

const categories: TCategory[] = [
  {
    id: '1',
    name: 'Бизнес и карьера',
    label: 'business',
    url: '/db/icons/briefcase.svg',
  },
  {
    id: '2',
    name: 'Иностранные языки',
    label: 'languages',
    url: '/db/icons/global.svg',
  },
  {
    id: '3',
    name: 'Дом и уют',
    label: 'home',
    url: '/db/icons/home.svg',
  },
  {
    id: '4',
    name: 'Творчество и искусство',
    label: 'art',
    url: '/db/icons/palette.svg',
  },
  {
    id: '5',
    name: 'Образование и развитие',
    label: 'education',
    url: '/db/icons/book.svg',
  },
  {
    id: '6',
    name: 'Здоровье и лайфстайл',
    label: 'health',
    url: '/db/icons/lifestyle.svg',
  },
];

const subcategories: TSubcategory[] = [
  { id: '1', name: 'Управление командой', category: categories[0] },
  { id: '2', name: 'Маркетинг и реклама', category: categories[0] },
  { id: '3', name: 'Продажи и переговоры', category: categories[0] },
  { id: '9', name: 'Английский', category: categories[1] },
  { id: '10', name: 'Французский', category: categories[1] },
  { id: '22', name: 'Рисование и иллюстрация', category: categories[3] },
  { id: '23', name: 'Фотография', category: categories[3] },
  { id: '24', name: 'Видеомонтаж', category: categories[3] },
  { id: '25', name: 'Музыка и звук', category: categories[3] },
  { id: '33', name: 'Скорочтение', category: categories[4] },
  { id: '36', name: 'Йога и медитация', category: categories[5] },
];

const towns: TTown[] = [
  { id: '1', name: 'Санкт-Петербург' },
  { id: '2', name: 'Кемерово' },
  { id: '3', name: 'Сочи' },
  { id: '4', name: 'Краснодар' },
  { id: '5', name: 'Красноярск' },
  { id: '11', name: 'Екатеринбург' },
  { id: '12', name: 'Новосибирск' },
  { id: '13', name: 'Казань' },
  { id: '14', name: 'Москва' },
];

const meta: Meta<typeof UserCreationForm> = {
  title: 'Widgets/UserCreationForm',
  component: UserCreationForm,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof UserCreationForm>;

export const Default: Story = {
  render: () => {
    const [name, setName] = useState('');
    const [birthDate, setBirthDate] = useState<Date | null>(null);
    const [gender, setGender] = useState<string | null>(null);
    const [city, setCity] = useState<string | null>(null);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
    const [avatarSrc, setAvatarSrc] = useState<string | undefined>(undefined);

    const handleAvatarChange = (file: File) => {
      const url = URL.createObjectURL(file);
      setAvatarSrc(url);
    };

    return (
      <div style={{ padding: '40px', background: '#f5f7f2' }}>
        <UserCreationForm
          name={name}
          birthDate={birthDate}
          gender={gender}
          city={city}
          selectedCategoryIds={selectedCategories}
          selectedSubcategoryIds={selectedSubcategories}
          onNameChange={e => setName(e.target.value)}
          onBirthDateChange={setBirthDate}
          onGenderChange={setGender}
          onCityChange={setCity}
          onCategoriesChange={setSelectedCategories}
          onSubcategoriesChange={setSelectedSubcategories}
          categories={categories}
          subcategories={subcategories}
          towns={towns}
          avatarSrc={avatarSrc}
          onAvatarChange={handleAvatarChange}
          onBack={() => alert('Назад')}
          onContinue={() => alert('Продолжить')}
        />
      </div>
    );
  },
};