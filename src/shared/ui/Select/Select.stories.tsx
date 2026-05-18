import { useState } from 'react';

import type { Meta, StoryObj } from '@storybook/react-vite';

import { Select } from './Select';

const meta: Meta<typeof Select> = {
  title: 'shared/Select',
  component: Select
};

export default meta;

type Story = StoryObj<typeof Select>;

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState('');

    return (
      <Select
  label='Пол'
  value={value}
  onChange={setValue}
  options={[
    { value: '', label: 'Не указан' },
    { value: 'male', label: 'Мужской' },
    { value: 'female', label: 'Женский' }
  ]}
/>
    );
  }
};

export const Multi: Story = {
  render: () => {
    return (
      <div style={{ '--select-width': '436px' } as React.CSSProperties}>
  <Select
    label='Категория навыка, которому хотите научиться'
    value='Выбрано: 1'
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
            <label>
              <input type='checkbox' defaultChecked /> Бизнес и карьера
            </label>

            <label>
              <input type='checkbox' /> Творчество и искусство
            </label>

            <label>
              <input type='checkbox' /> Иностранные языки
            </label>

            <label>
              <input type='checkbox' /> Дом и уют
            </label>
          </div>
        </Select>
      </div>
    );
  }
};