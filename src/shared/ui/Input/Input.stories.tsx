import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useState } from 'react';
import { fn } from 'storybook/test';
import { Input } from './Input';

const SearchIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
  >
    <path
      d='M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M21 21L16.65 16.65'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

const EyeIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
  >
    <path
      d='M1 12C2.73 7.61 7 4.5 12 4.5C17 4.5 21.27 7.61 23 12C21.27 16.39 17 19.5 12 19.5C7 19.5 2.73 16.39 1 12Z'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

const EyeSlashIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
  >
    <path
      d='M3 3L21 21'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M10.58 10.58C10.21 10.95 10 11.46 10 12C10 13.1 10.9 14 12 14C12.54 14 13.05 13.79 13.42 13.42'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M9.88 5.09C10.56 4.86 11.27 4.74 12 4.74C17 4.74 21.27 7.85 23 12.24C22.48 13.56 21.71 14.77 20.75 15.79'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M6.23 6.23C4.18 7.62 2.56 9.68 1.5 12.24C3.23 16.63 7.5 19.74 12.5 19.74C14.05 19.74 15.54 19.44 16.88 18.89'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

const ArrowDownIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
  >
    <path
      d='M6 9L12 15L18 9'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

const CloseIcon = () => (
  <svg
    width='24'
    height='24'
    viewBox='0 0 24 24'
    fill='none'
    xmlns='http://www.w3.org/2000/svg'
    aria-hidden='true'
  >
    <path
      d='M18 6L6 18'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
    <path
      d='M6 6L18 18'
      stroke='currentColor'
      strokeWidth='1.5'
      strokeLinecap='round'
      strokeLinejoin='round'
    />
  </svg>
);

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
