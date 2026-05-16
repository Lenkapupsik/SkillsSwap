import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'shared/ui/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    value: '',
    placeholder: 'Введите текст',
    variant: 'default',
    status: 'default',
    type: 'text'
  },
  argTypes: {
    onChange: {
      control: false
    },
    className: {
      control: false
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

const renderInput = (args: React.ComponentProps<typeof Input>) => {
  const [value, setValue] = useState(args.value ?? '');

  return (
    <div style={{ width: 400 }}>
      <Input
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </div>
  );
};

export const Default: Story = {
  render: renderInput
};

export const Error: Story = {
  render: renderInput,
  args: {
    status: 'error',
    message: 'Пароль должен содержать не менее 8 знаков'
  }
};

export const Success: Story = {
  render: renderInput,
  args: {
    status: 'success'
  }
};

export const Search: Story = {
  render: renderInput,
  args: {
    variant: 'search',
    placeholder: 'Искать навык'
  }
};

export const Password: Story = {
  render: renderInput,
  args: {
    type: 'password',
    placeholder: 'Введите пароль'
  }
};
