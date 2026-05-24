/** Категории навыков */
export type TCategory =
  | 'business'
  | 'languages'
  | 'home'
  | 'art'
  | 'education'
  | 'health'
  | 'other';

/** Город */
export interface TTown {
  id: number;
  name: string;
}

/** Подкатегория */
export interface TSubcategory {
  id: number;
  name: string;
  categoryId: number;
}

/** Навык (из skills.json) */
export interface TSkill {
  id: number;
  name: string;
  description: string;
  subCategoryId: number;
  images: string[];
}

/** Навык пользователя (связка с категорией для тегов) */
export interface TUserSkill {
  id: number;
  name: string;
  category: TCategory;
}

/** Пользователь */
export interface TUser {
  id: number;
  name: string;
  gender: string;
  birthdate: string; // 'DD.MM.YYYY'
  townId: number;
  skillId: number; // основной навык (может научить)
  subcategoriesId: number[]; // хочет научиться
  createdAt: string;
  avatar: string;
  favorite: number[]; // id избранных пользователей
  description: string;
}
