import type { Meta, StoryObj } from '@storybook/react-vite';
import type { TCategory, TSkill, TUser } from '../../shared/lib/types';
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

const mockCategory: TCategory = {
  id: 'cat-1',
  name: 'art',
  label: 'Творчество и искусство',
  url: '/db/icons/palette.svg'
};

const skill: TSkill = {
  id: 'skill-1',
  name: 'Игра на барабанах',
  description:
    'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aspernatur ullam ipsa iste eum quas optio culpa possimus vel sint, magni minus. Pariatur asperiores tempora possimus deserunt facilis expedita cumque! Eius?',
  subCategory: {
    id: 'sub-1',
    name: 'Музыка и искусство',
    category: mockCategory
  },
  images: [
    '../../../public/db/images/management-1.jpg',
    '../../../public/db/images/management-2.jpg',
    '../../../public/db/images/management-3.jpg',
    '../../../public/db/images/management-4.jpg',
    '../../../public/db/images/management-5.jpg'
  ]
};

const defaultUser: TUser = {
  id: '1',
  email: 'Mariia@gmail.com',
  name: 'Мария',
  birthdate: new Date('1995-10-28'),
  gender: 'female',
  town: { id: '1', name: 'Москва' },
  description:
    'Люблю учиться новому, особенно если это можно делать за чаем и в пижаме. Всегда готова пообщаться и обменяться чем-то интересным!',
  avatar: 'public/db/avatars/avatar-man-1.jpg',
  password: '',
  skill: skill,
  subcategories: [],
  createdAt: new Date()
  //favorite: []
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
    onEmailChange: () => {}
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
