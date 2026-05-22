import { useState } from 'react';
import type { CSSProperties } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';

import { Select } from './Select';

const meta: Meta<typeof Select> = {
  title: 'shared/Select',
  component: Select
};

export default meta;

type Story = StoryObj<typeof Select>;

const genderOptions = [
  { value: 'not-specified', label: 'Не указан' },
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' }
];

const categoryOptions = [
  { value: 'business', label: 'Бизнес и карьера' },
  { value: 'art', label: 'Творчество и искусство' },
  { value: 'languages', label: 'Иностранные языки' },
  { value: 'home', label: 'Дом и уют' }
];

const cityOptions = [
  { value: 'saint-petersburg', label: 'Санкт-Петербург' },
  { value: 'samara', label: 'Самара' },
  { value: 'saratov', label: 'Саратов' },
  { value: 'saransk', label: 'Саранск' }
];

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState<string | string[] | null>(null);

    return (
      <Select
        label='Пол'
        placeholder='Не указан'
        value={value}
        onChange={setValue}
        options={genderOptions}
        errorMessage='Пол не выбран'
      />
    );
  }
};

export const Multi: Story = {
  render: () => {
    const [value, setValue] = useState<string | string[] | null>([]);

    return (
      <div style={{ '--select-width': '436px' } as CSSProperties}>
        <Select
          label='Категория навыка, которому хотите научиться'
          placeholder='Выберите категорию'
          value={value}
          onChange={setValue}
          options={categoryOptions}
          isMulti
          errorMessage='Выберите хотя бы одну категорию'
        />
      </div>
    );
  }
};

export const WithSearch: Story = {
  render: () => {
    const [value, setValue] = useState<string | string[] | null>(null);

    return (
      <div style={{ '--select-width': '436px' } as CSSProperties}>
        <Select
          label='Город'
          placeholder='Не указан'
          value={value}
          onChange={setValue}
          options={cityOptions}
          isSearchable
          errorMessage='Город не выбран'
        />
      </div>
    );
  }
};