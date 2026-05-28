// Статус сообщения
export type MessageStatus = 'read' | 'unread';

// Сообщение в профиле
export type ProfileMessage = {
  id: string;
  senderId: string;
  recipientId: string;
  status: MessageStatus;
  title: string;
  message: string;
  createdAt: Date;
};

// Категория скилла
export type TCategory = {
  id: string;
  name: string;
  label: string;
  url: string;
};

// Город
export type TTown = {
  id: string;
  name: string;
};

// Подкатегория скилла
export type TSubcategory = {
  id: string;
  name: string;
  category: TCategory;
};

// Навык
export type TSkill = {
  id: string;
  name: string;
  description: string;
  subCategory: TSubcategory;
  images: string[];
};

// Пользователь
export interface TUser {
  id: string;
  name: string;
  gender: string;
  birthdate: Date;
  town: TTown;
  skill: TSkill; // основной навык (может научить)
  subcategories: TSubcategory[]; // хочет научиться
  createdAt: Date;
  avatar: string;
  favorite: number[]; // id избранных пользователей
  description: string;
  email: string;
  password: string;
}


export type SkillTypeFilterValue = 'all' | 'learn' | 'teach';

/** Единый объект состояния всех фильтров */
export interface FiltersState {
  skillType: SkillTypeFilterValue;
  gender: 'all' | 'male' | 'female';
  cityIds: string[];
  skillIds: string[];
}