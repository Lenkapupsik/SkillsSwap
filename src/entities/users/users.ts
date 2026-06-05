import mockUsersUrl from '/db/users.json?url';
import { getSubcategoryById } from '../subCategories/subCategories';
import { getSkillById, saveSkill } from '../skills/skills';
import { getTownById } from '../towns/towns';
import type { FiltersState, TNewUser, TUserDto } from '../../shared/lib/types';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';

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

const mockUsers = await fetch(mockUsersUrl).then((res) => res.json());

let users: TUserDto[] = mockUsers.map((user: TMockUser) => {
  return {
    id: user.id,
    name: user.name,
    gender: user.gender,
    birthdate: user.birthdate,
    town: getTownById(user.townId),
    skill: getSkillById(user.skillId),
    subcategories: user.subcategoriesId.map((subId) =>
      getSubcategoryById(subId)
    ),
    createdAt: user.createdAt,
    avatar: user.avatar,
    favoriteByYou: user.favoriteByYou,
    likes: user.likes,
    description: user.description,
    email: user.email,
    password: user.password
  };
});

let currentUser: TUserDto = null;

export default users;

export function registerUser(user: TNewUser): TUserDto {
  if (getUserByEmail(user.email)) {
    throw new Error('Email is already used');
  }
  const newUser = {
    ...user,
    id: uuidv4(),
    birthdate: format(user.birthdate, 'dd.mm.yyyy'),
    createdAt: format(new Date(), 'dd.mm.yyyy'),
    favoriteByYou: [],
    likes: [],
    skill: saveSkill(user.skill),
  };
  users.push(newUser);
  return newUser;
}

export function updateUser(user: TUserDto): TUserDto {
  const potentialUser = getUserByEmail(user.email);
  if (potentialUser && potentialUser.id !== user.id) {
    throw new Error('Email is already used');
  }

  const updatedUser = getUserById(user.id);
  if (updatedUser) {
    const newUpdatedUser = {
      ...updatedUser,
      name: user.name,
      gender: user.gender,
      birthdate: format(user.birthdate, 'dd.mm.yyyy'),
      town: user.town,
      avatar: user.avatar,
      description: user.description,
      email: user.email
    };

    users = [
      ...users.map((item) => (item.id === user.id ? newUpdatedUser : item))
    ];

    currentUser = newUpdatedUser;
    return newUpdatedUser;
  }

  currentUser = updatedUser;
  return updatedUser;
}

export function toggleFavoriteUser(userId: string): TUserDto[] | null {
  // Получаем текущего пользователя и целевого пользователя
  const user = getUserById(userId);
  if (!currentUser || !user) return null;

  // Проверяем, есть ли пользователь в избранных у текущего
  const isFavorite = currentUser.favoriteByYou.includes(userId);

  // Используем иммутабельные операции для обновления состояния
  if (isFavorite) {
    currentUser = {
      ...currentUser,
      favoriteByYou: [
        ...currentUser.favoriteByYou.filter((id) => id !== userId)
      ]
    };
    users = users.map((user) => {
      if (user.id === userId) {
        return {
          ...user,
          likes: [...user.likes.filter((id) => id !== currentUser.id)]
        };
      } else {
        return user;
      }
    });
    return users;
  } else {
    currentUser = {
      ...currentUser,
      favoriteByYou: [...currentUser.favoriteByYou, userId]
    };

    users = users.map((user) => {
      if (user.id === userId) {
        return {
          ...user,
          likes: [...user.likes, currentUser.id]
        };
      } else {
        return user;
      }
    });
    // Возвращаем обновлённого пользователя
    return users;
  }
}

export function authorizeUser(data: {
  email: string;
  password: string;
}): TUserDto | null {
  const user = getUserByEmail(data.email);
  if (user && user.password === data.password) {
    currentUser = user;
    return user;
  } else {
    return null;
  }
}

export function getCurrentUser(): TUserDto | null {
  return currentUser;
}

export function logoutUser(): void {
  currentUser = null;
}

export function getAllUsers(): TUserDto[] {
  return excludeCurrentUser(users);
}

export function getUserById(id: string): TUserDto | undefined {
  return users.find((user) => user.id === id);
}

export function sortUsersByCreationDate(
  externalUsers?: TUserDto[]
): TUserDto[] {
  let data = externalUsers ? externalUsers : users;
  data = excludeCurrentUser(data);
  return [...data].sort((a, b) => {
    // Сортировка по убыванию: более новые пользователи — выше
    return a.createdAt > b.createdAt ? -1 : 1;
  });
}

export function sortUsersByLikes(externalUsers?: TUserDto[]): TUserDto[] {
  let data = externalUsers ? externalUsers : users;
  data = excludeCurrentUser(data);
  return [...data].sort((a, b) => {
    const likesA = a.likes?.length || 0;
    const likesB = b.likes?.length || 0;

    if (likesA === likesB) return 0;
    return likesA > likesB ? -1 : 1; // сортировка по убыванию: больше лайков — выше
  });
}

export function filterUsersByTown(
  users: TUserDto[],
  townId: string[]
): TUserDto[] {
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

export function filterUsersByGender(
  users: TUserDto[],
  gender: string
): TUserDto[] {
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
  users: TUserDto[],
  categorySearch: TCategoryFilter,
  categoryId: string[],
  subCategoryId: string[]
): TUserDto[] {
  // начинаем с полного множества пользователей
  let result = new Set<TUserDto>();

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
}: FiltersState): TUserDto[] {
  let result: TUserDto[] = users;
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
    result = sortUsersByCreationDate(result);
  }
  return result;
}

function getUserByEmail(email: string): TUserDto | null {
  return users.find((userSearch) => email === userSearch.email);
}

function excludeCurrentUser(data: TUserDto[]): TUserDto[] {
  if (currentUser) {
    return data.filter((user) => {
      if (user.email !== currentUser.email) {
        return user;
      }
    });
  } else {
    return data;
  }
}
