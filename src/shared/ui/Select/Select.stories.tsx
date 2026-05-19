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
  { value: '', label: 'Не указан' },
  { value: 'male', label: 'Мужской' },
  { value: 'female', label: 'Женский' }
];

const cityOptions = [
  { value: '', label: 'Не указан' },
  { value: 'saint-petersburg', label: 'Санкт-Петербург' },
  { value: 'samara', label: 'Самара' },
  { value: 'saratov', label: 'Саратов' },
  { value: 'saransk', label: 'Саранск' }
];

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState<string | null>(null);

    return (
      <Select
        label='Пол'
        placeholder='Не указан'
        value={value}
        onChange={setValue}
        options={genderOptions}
      />
    );
  }
};

export const Multi: Story = {
  render: () => {
    const [selectedValues, setSelectedValues] = useState<string[]>([]);

    const options = [
      'Бизнес и карьера',
      'Творчество и искусство',
      'Иностранные языки',
      'Дом и уют'
    ];

    const handleChange = (option: string) => {
      setSelectedValues((prev) =>
        prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
      );
    };

    return (
      <div style={{ '--select-width': '436px' } as CSSProperties}>
        <Select
          label='Категория навыка, которому хотите научиться'
          placeholder='Выберите категорию'
          value={selectedValues.length > 0 ? `Выбрано: ${selectedValues.length} шт.` : null}
          isMulti
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              padding: '12px 20px'
            }}
          >
            {options.map((option) => (
              <label key={option}>
                <input
                  type='checkbox'
                  checked={selectedValues.includes(option)}
                  onChange={() => handleChange(option)}
                />{' '}
                {option}
              </label>
            ))}
          </div>
        </Select>
      </div>
    );
  }
};

export const WithInput: Story = {
  render: () => {
    const [value, setValue] = useState<string | null>(null);
    const [inputValue, setInputValue] = useState('');

    const filteredOptions = cityOptions.filter((option) =>
      option.label.toLowerCase().includes(inputValue.toLowerCase())
    );

    const handleChange = (newValue: string) => {
      setValue(newValue);

      const selectedOption = cityOptions.find((option) => option.value === newValue);
      setInputValue(selectedOption?.label ?? '');
    };

    return (
      <div style={{ '--select-width': '436px' } as CSSProperties}>
        <Select
          label='Город'
          placeholder='Введите город'
          value={value}
          onChange={handleChange}
          options={filteredOptions}
          withInput
          inputValue={inputValue}
          onInputChange={setInputValue}
        />
      </div>
    );
  }
};