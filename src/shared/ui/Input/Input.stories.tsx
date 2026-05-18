import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState, type ComponentProps } from 'react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'shared/ui/Input',
  component: Input,
  tags: ['!autodocs'],
  argTypes: {
    value: {
      control: false,
      table: { disable: true }
    },
    onChange: {
      control: false,
      table: { disable: true }
    },
    className: {
      control: false,
      table: { disable: true }
    },
    leftIcon: {
      control: false,
      table: { disable: true }
    },
    rightButtonIcon: {
      control: false,
      table: { disable: true }
    },
    onRightButtonClick: {
      control: false,
      table: { disable: true }
    },
    rightButtonAriaLabel: {
      control: false,
      table: { disable: true }
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

function ControlledInputStory(args: ComponentProps<typeof Input>) {
  const [value, setValue] = useState('');

  return (
    <div style={{ width: 400 }}>
      <Input
        {...args}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
    </div>
  );
}

export const Default: Story = {
  render: (args) => (
    <ControlledInputStory
      {...args}
      placeholder='Введите текст'
      status='default'
      appearance='default'
      type='text'
    />
  )
};

export const Error: Story = {
  render: (args) => (
    <ControlledInputStory
      {...args}
      placeholder='Введите текст'
      status='error'
      appearance='default'
      message='Пароль должен содержать не менее 8 знаков'
    />
  )
};

export const Success: Story = {
  render: (args) => (
    <ControlledInputStory
      {...args}
      placeholder='Введите текст'
      status='success'
      appearance='default'
      message='Поле заполнено корректно'
    />
  )
};
