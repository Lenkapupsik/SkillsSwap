import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { fn } from 'storybook/test';
import { Input } from './Input';

import SearchIcon from '../Icons/search.svg?react';
import EyeIcon from '../Icons/eye.svg?react';
import EyeSlashIcon from '../Icons/eye-slash.svg?react';
import ArrowDownIcon from '../Icons/chevron-down.svg?react';
import CloseIcon from '../Icons/cross.svg?react';

const meta = {
  title: 'Shared/Input',
  component: Input,
  tags: ['autodocs'],
  args: {
    value: '',
    onChange: fn(),
    status: 'default',
    appearance: 'default'
  },
  argTypes: {
    value: { control: false },
    onChange: { action: 'changed' },
    leftIcon: { control: false },
    rightIcon: { control: false },
    rightButtonIcon: { control: false },
    onRightButtonClick: { action: 'right button clicked' }
  },
  render: (args) => {
    const [value, setValue] = useState(args.value ?? '');

    useEffect(() => {
      setValue(args.value ?? '');
    }, [args.value]);

    return (
      <div style={{ width: 400 }}>
        <Input
          {...args}
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            args.onChange(event);
          }}
        />
      </div>
    );
  }
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Search: Story = {
  args: {
    placeholder: 'Искать навык',
    appearance: 'borderless',
    leftIcon: <SearchIcon />
  }
};

export const SearchWithValue: Story = {
  args: {
    value: 'React',
    placeholder: 'Искать навык',
    appearance: 'borderless',
    leftIcon: <SearchIcon />,
    rightButtonIcon: <CloseIcon />,
    rightButtonAriaLabel: 'Очистить поле',
    onRightButtonClick: fn()
  }
};

export const Password: Story = {
  args: {
    label: 'Пароль',
    type: 'password',
    placeholder: 'Введите ваш пароль',
    rightButtonIcon: <EyeIcon />,
    rightButtonAriaLabel: 'Показать пароль',
    message: 'Пароль должен содержать не менее 8 знаков',
    onRightButtonClick: fn()
  }
};

export const PasswordVisible: Story = {
  args: {
    label: 'Пароль',
    type: 'text',
    value: 'password123',
    placeholder: 'Введите ваш пароль',
    rightButtonIcon: <EyeSlashIcon />,
    rightButtonAriaLabel: 'Скрыть пароль',
    message: 'Пароль должен содержать не менее 8 знаков',
    onRightButtonClick: fn()
  }
};

export const CitySelect: Story = {
  args: {
    label: 'Город',
    placeholder: 'Выберите город',
    rightIcon: <ArrowDownIcon />
  }
};
