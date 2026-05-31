import mockUsers from '../../../public/db/users.json';
import { getSubcategoryById } from '../subCategories/subCategories';
import { getSkillById } from '../skills/skills';
import { getTownById } from '../towns/towns';
import type { FiltersState, TNewUser, TUser } from '../../shared/lib/types';
import { v4 as uuidv4 } from 'uuid';
import { parse } from 'date-fns';

export type TCategoryFilter = 'all' | 'teach' | 'learn';
export type TGenderFilter = 'all' | 'male' | 'female';

type TMockUser = {
  id: string;
  name: string;
  gender: string;
  birthdate: string;
  townId: string;
  skillId: string;
  subcategoriesId: string[];
  createdAt: string;
  avatar: string;
  favoriteByYou: string[];
  likes: string[];
  description: string;
  email: string;
  password: string;
};

const users: TUser[] = mockUsers.map((user: TMockUser) => {
  return {
    id: user.id,
    name: user.name,
    gender: user.gender,
    birthdate: parse(user.birthdate, 'dd.MM.yyyy', new Date()),
    town: getTownById(user.townId),
    skill: getSkillById(user.skillId),
    subcategories: user.subcategoriesId.map((subId) =>
      getSubcategoryById(subId)
    ),
    createdAt: parse(user.createdAt, 'dd.MM.yyyy', new Date()),
    avatar: user.avatar,
    favoriteByYou: user.favoriteByYou,
    likes: user.likes,
    description: user.description,
    email: user.email,
    password: user.password
  };
});

let currentUser = null;

export default users;

export function registerUser(user: TNewUser): TUser {
  if (getUserByEmail(user.email)) {
    throw new Error('Email is already used');
  }
  const newUser = {
    ...user,
    id: uuidv4(),
    createdAt: new Date(),
    favoriteByYou: [],
    likes: []
  };
  users.push(newUser);
  return newUser;
}

export function updateUser(user: TUser): TUser {
  const potentialUser = getUserByEmail(user.email);
  if (potentialUser && potentialUser.email != user.email) {
    throw new Error('Email is already used');
  }

  const updatedUser = getUserById(user.id);
  if (updatedUser) {
    updatedUser.name = user.name;
    updatedUser.gender = user.gender;
    updatedUser.birthdate = user.birthdate;
    updatedUser.town = user.town;
    updatedUser.avatar = user.avatar;
    updatedUser.description = user.description;
    updatedUser.email = user.email;
  }
  currentUser = user;
  return user;
}

export function authorizeUser(data: {
  email: string;
  password: string;
}): TUser | null {
  const user = getUserByEmail(data.email);
  if (user && user.password === data.password) {
    currentUser = user;
    return user;
  } else {
    return null;
  }
}

export function getCurrentUser(): TUser | null {
  return currentUser;
}

export function logoutUser(): void {
  currentUser = null;
}

export function getAllUsers(): TUser[] {
  return excludeCurrentUser(users);
}

export function getUserById(id: string): TUser | undefined {
  return users.find((user) => user.id === id);
}

export function sortUsersByCreationDate(
  externalUsers?: TUser[],
  selection?: number
): TUser[] {
  let data = externalUsers ? externalUsers : users;
  data = excludeCurrentUser(data);
  const result: TUser[] = data.sort(function (a, b) {
    if (a.createdAt > b.createdAt) {
      return -1;
    }
  });
  if (selection > 0) {
    return result.slice(0, selection - 1);
  } else {
    return result;
  }
}

export function sortUsersByLikes(
  externalUsers?: TUser[],
  selection?: number
): TUser[] {
  let data = externalUsers ? externalUsers : users;
  data = excludeCurrentUser(data);
  const result = data.sort(function (a, b) {
    if (a.likes.length > b.likes.length) {
      return -1;
    }
  });
  if (selection > 0) {
    return result.slice(0, selection - 1);
  } else {
    return result;
  }
}

export function filterUsersByTown(users: TUser[], townId: string[]): TUser[] {
  if (townId.length === 0) {
    return users;
  }
  if (townId.length === 1) {
    return users.filter((user) => {
      if (user.town.id === townId[0]) {
        return user;
      }
    });
  }
  if (townId.length > 1) {
    townId.forEach((town) => {
      return users.filter((user) => {
        if (user.town.id === town) {
          return user;
        }
      });
    });
  }
}

export function filterUsersByGender(users: TUser[], gender: string): TUser[] {
  if (gender === 'all') {
    return users;
  }
  users.filter((user) => {
    if (user.gender === gender) {
      return user;
    }
  });
}

export function filterUsersByCategoryType(
  users: TUser[],
  categorySearch: TCategoryFilter,
  categoryId: string[],
  subCategoryId: string[]
): TUser[] {
  // начинаем с полного множества пользователей
  let result = new Set<TUser>();

  if (categoryId.length === 0 && subCategoryId.length === 0) {
    result = new Set(users);
  } else {
    // выбран вариант "все"
    if (categorySearch === 'all') {
      // подкатегории не выбраны
      if (subCategoryId.length === 0) {
        categoryId.forEach((cutId) => {
          users.forEach((user) => {
            if (
              user.skill.subCategory.category.id === cutId ||
              user.subcategories.find((sub) => sub.category.id === cutId)
            ) {
              result.add(user);
            }
          });
        });
        // подкатегории выбраны
      } else {
        subCategoryId.forEach((subId) => {
          users.forEach((user) => {
            if (
              user.subcategories.some((sub) => sub.id === subId) ||
              user.skill.subCategory.id === subId
            ) {
              result.add(user);
            }
          });
        });
      }
      // выбран вариант "учу"
    } else if (categorySearch === 'teach') {
      // подкатегории не выбраны
      if (subCategoryId.length === 0) {
        categoryId.forEach((cutId) => {
          users.forEach((user) => {
            if (user.skill.subCategory.category.id === cutId) {
              result.add(user);
            }
          });
        });
        // подкатегории выбраны
      } else {
        subCategoryId.forEach((subId) => {
          users.forEach((user) => {
            if (user.skill.subCategory.id === subId) {
              result.add(user);
            }
          });
        });
      }
      // выбран вариант "хочу"
    } else if (categorySearch === 'learn') {
      // подкатегории не выбраны
      if (subCategoryId.length === 0) {
        categoryId.forEach((cutId) => {
          users.forEach((user) => {
            if (user.subcategories.find((sub) => sub.category.id === cutId)) {
              result.add(user);
            }
          });
        });
      }
      // подкатегории выбраны
      else {
        subCategoryId.forEach((subId) => {
          users.forEach((user) => {
            if (user.subcategories.some((sub) => sub.id === subId)) {
              result.add(user);
            }
          });
        });
      }
    }
  }
  return Array.from(result);
}

export function filterUsers({
  gender,
  cityIds,
  skillType,
  categoryIds,
  subcategoryIds
}: FiltersState): TUser[] {
  let result: TUser[] = users;
  if (gender) {
    result = filterUsersByGender(result, gender);
  }
  if (cityIds.length > 0 && result) {
    result = filterUsersByTown(result, cityIds);
  }
  if ((categoryIds.length > 0 || subcategoryIds.length > 0) && result) {
    result = filterUsersByCategoryType(
      result,
      skillType,
      categoryIds,
      subcategoryIds
    );
  }
  if (result) {
    result = sortUsersByCreationDate(result, null);
  }
  return result;
}

function getUserByEmail(email: string): TUser | null {
  return users.find((userSearch) => email === userSearch.email);
}

function excludeCurrentUser(users: TUser[]): TUser[] {
  if (currentUser) {
    return users.filter((user) => {
      if (user.email !== currentUser.email) {
        return user;
      }
    });
  } else {
    return users;
  }
}
