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