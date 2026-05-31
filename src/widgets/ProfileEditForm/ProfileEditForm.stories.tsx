import type { Meta, StoryObj } from '@storybook/react';
import type { TUser } from '../../shared/lib/types';
import { ProfileEditForm } from './ProfileEditForm';

const genderOptions = [
  { value: 'female', label: 'Женский' },
  { value: 'male', label: 'Мужской' }
];

const cityOptions = [
  { value: '1', label: 'Москва' },
  { value: '2', label: 'Санкт-Петербург' },
  { value: '3', label: 'Екатеринбург' },
  { value: '4', label: 'Новосибирск' }
];

const defaultUser: TUser = {
  id: '1',
  email: 'Mariia@gmail.com',
  name: 'Мария',
  birthdate: new Date('1995-10-28'),
  gender: 'female',
  town: { id: '1', name: 'Москва' },
  description:
    'Люблю учиться новому, особенно если это можно делать за чаем и в пижаме. Всегда готова пообщаться и обменяться чем-то интересным!',
  avatar: '/images/image.png',
  password: '',
  skill: {} as any,
  subcategories: [],
  createdAt: new Date(),
  favorite: []
};

const meta: Meta<typeof ProfileEditForm> = {
  title: 'Features/ProfileEditForm',
  component: ProfileEditForm,
  parameters: {
    layout: 'padded'
  },
  args: {
    initialValues: defaultUser,
    genderOptions,
    cityOptions,
    onSave: (data) => console.log('Сохранено:', data),
    onEmailChange: () => {},
    emailError: 'fff'
  }
};

export default meta;
type Story = StoryObj<typeof ProfileEditForm>;

export const Default: Story = {};

export const WithEmailError: Story = {
  args: {
    emailError: 'Этот email уже используется'
  }
};
