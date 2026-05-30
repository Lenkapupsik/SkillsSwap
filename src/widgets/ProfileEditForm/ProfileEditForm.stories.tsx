import type { Meta, StoryObj } from '@storybook/react';
import { ProfileEditForm } from './ProfileEditForm';

const genderOptions = [
  { value: 'female', label: 'Женский' },
  { value: 'male', label: 'Мужской' }
];

const cityOptions = [
  { value: 'moscow', label: 'Москва' },
  { value: 'spb', label: 'Санкт-Петербург' },
  { value: 'ekb', label: 'Екатеринбург' },
  { value: 'nsk', label: 'Новосибирск' }
];

const defaultValues = {
  email: 'Mariia@gmail.com',
  name: 'Мария',
  birthDate: new Date('1995-10-28'),
  gender: 'female',
  city: 'moscow',
  bio: 'Люблю учиться новому, особенно если это можно делать за чаем и в пижаме. Всегда готова пообщаться и обменяться чем-то интересным!',
  avatarSrc: '../public/images/image.png'
};

const meta: Meta<typeof ProfileEditForm> = {
  title: 'Features/ProfileEditForm',
  component: ProfileEditForm,
  parameters: {
    layout: 'padded'
  },
  args: {
    initialValues: defaultValues,
    genderOptions,
    cityOptions,
    onSave: (data) => console.log('Сохранено:', data)
  }
};

export default meta;
type Story = StoryObj<typeof ProfileEditForm>;

// Основное состояние — как на макете
export const Default: Story = {};

// Пустая форма — новый пользователь
{
  /*export const Empty: Story = {
  args: {
    initialValues: {
      email: '',
      name: '',
      birthDate: null,
      gender: null,
      city: null,
      bio: '',
      avatarSrc: '',
    },
  },
};

// Без аватара
export const NoAvatar: Story = {
  args: {
    initialValues: {
      ...defaultValues,
      avatarSrc: '',
    },
  },
}; */
}
