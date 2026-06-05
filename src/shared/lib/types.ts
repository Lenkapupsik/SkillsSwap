// Статус сообщения
export type TMessageStatus = 'read' | 'unread';

// Сообщение в профиле
export type TProfileMessage = {
  id: string;
  senderId: string;
  recipientId: string;
  status: TMessageStatus;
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
  favoriteByYou?: string[]; // id избранных пользователей
  likes?: string[]; // id пользователей, которые добавили вас в избранное
  description?: string;
  email: string;
  password: string;
}

export type TUserDto = {
  id: string;
  name: string;
  gender: string;
  birthdate: string;
  town: TTown;
  skill: TSkill; // основной навык (может научить)
  subcategories: TSubcategory[]; // хочет научиться
  createdAt: string;
  avatar: string;
  favoriteByYou?: string[]; // id избранных пользователей
  likes?: string[]; // id пользователей, которые добавили вас в избранное
  description?: string;
  email: string;
  password: string;
};

export type TNewUser = {
  name: string;
  gender: string;
  birthdate: string;
  town: TTown;
  skill: TNewSkill;
  subcategories: TSubcategory[];
  avatar: string;
  email: string;
  password: string;
};

export type TNewMessage = Omit<TProfileMessage, 'id' | 'createdAt'>;

export type TNewSkill = {
  name: string;
  description: string;
  subCategory: TSubcategory | null;
  images: string[];
};

export type SkillTypeFilterValue = 'all' | 'learn' | 'teach';

/** Единый объект состояния всех фильтров */
export interface FiltersState {
  skillType: SkillTypeFilterValue;
  gender: 'all' | 'male' | 'female';
  cityIds: string[];
  categoryIds: string[];
  subcategoryIds: string[];
}
