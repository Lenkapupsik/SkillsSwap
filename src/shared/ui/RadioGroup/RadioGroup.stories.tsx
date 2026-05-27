
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { RadioGroup } from './RadioGroup';

const meta: Meta<typeof RadioGroup> = {
  title: 'shared/RadioGroup',
  component: RadioGroup,
  parameters: {
    layout: 'centered',
  },
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

export const SkillTypeFilter: Story = {
  render: () => {
    const [value, setValue] = useState('all');
    return (
      <div style={{ width: '250px' }}>
        <h4 style={{ marginBottom: '12px' }}>Фильтры</h4>
        <RadioGroup
          name="skillType"
          options={[
            { value: 'all', label: 'Всё' },
            { value: 'learn', label: 'Хочу научиться' },
            { value: 'teach', label: 'Могу научить' },
          ]}
          value={value}
          onChange={setValue}
          direction="vertical"
        />
      </div>
    );
  },
};

export const GenderFilter: Story = {
  render: () => {
    const [value, setValue] = useState('all');
    return (
      <div style={{ width: '250px' }}>
        <h4 style={{ marginBottom: '12px' }}>Пол автора</h4>
        <RadioGroup
          name="gender"
          options={[
            { value: 'all', label: 'Не имеет значения' },
            { value: 'male', label: 'Мужской' },
            { value: 'female', label: 'Женский' },
          ]}
          value={value}
          onChange={setValue}
          direction="vertical"
        />
      </div>
    );
  },
};

export const Horizontal: Story = {
  render: () => {
    const [value, setValue] = useState('option1');
    return (
      <RadioGroup
        name="horizontal"
        options={[
          { value: 'option1', label: 'Опция 1' },
          { value: 'option2', label: 'Опция 2' },
          { value: 'option3', label: 'Опция 3' },
        ]}
        value={value}
        onChange={setValue}
        direction="horizontal"
      />
    );
  },
};