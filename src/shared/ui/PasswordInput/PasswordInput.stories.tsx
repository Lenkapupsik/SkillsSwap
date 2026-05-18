import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { PasswordInput } from './PasswordInput';

const meta: Meta<typeof PasswordInput> = {
  title: 'shared/ui/PasswordInput',
  component: PasswordInput
};

export default meta;
type Story = StoryObj<typeof meta>;

function RenderPasswordInput(args: React.ComponentProps<typeof PasswordInput>) {
  const [value, setValue] = useState(args.value ?? '');

  return (
    <div style={{ width: 400 }}>
      <PasswordInput
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </div>
  );
}

export const Default: Story = {
  render: (args) => <RenderPasswordInput {...args} />,
  args: {
    label: 'Пароль',
    placeholder: 'Введите пароль',
    value: '',
    status: 'default'
  }
};

export const WithValue: Story = {
  render: (args) => <RenderPasswordInput {...args} />,
  args: {
    label: 'Пароль',
    placeholder: 'Введите пароль',
    value: 'password123',
    status: 'default'
  }
};

export const Error: Story = {
  render: (args) => <RenderPasswordInput {...args} />,
  args: {
    label: 'Пароль',
    placeholder: 'Введите пароль',
    value: '123',
    status: 'error',
    message: 'Пароль слишком короткий'
  }
};

export const Success: Story = {
  render: (args) => <RenderPasswordInput {...args} />,
  args: {
    label: 'Пароль',
    placeholder: 'Введите пароль',
    value: 'StrongPassword123',
    status: 'success',
    message: 'Надёжный пароль'
  }
};
