import type { Meta, StoryObj } from '@storybook/react-vite';

import { Select } from './Select';

const meta: Meta<typeof Select> = {
  title: 'shared/Select',
  component: Select
};

export default meta;

type Story = StoryObj<typeof Select>;

export const Default: Story = {
  args: {
    value: 'not-selected',
    options: [
      { value: 'not-selected', label: 'Не указан' },
      { value: 'male', label: 'Мужской' },
      { value: 'female', label: 'Женский' }
    ],
    onChange: () => {}
  }
};