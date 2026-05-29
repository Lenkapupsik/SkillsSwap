import mockUsers from '../../../public/db/users.json';
import { getSubcategoryById } from '../subCategories/subCategories';
import { getSkillById } from '../skills/skills';
import { getTownById } from '../towns/towns';
import type { TNewUser, TUser } from '../../shared/lib/types';
import { v4 as uuidv4 } from 'uuid';

export type TSkillFilter = 'all' | 'teach' | 'learn';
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
    birthdate: new Date(user.birthdate),
    town: getTownById(user.townId),
    skill: getSkillById(user.skillId),
    subcategories: user.subcategoriesId.map((subId) =>
      getSubcategoryById(subId)
    ),
    createdAt: new Date(user.createdAt),
    avatar: user.avatar,
    favoriteByYou: user.favoriteByYou,
    likes: user.likes,
    description: user.description,
    email: user.email,
    password: user.password
  };
});

export default users;

export function registerUser(user: TNewUser): string {
  if (isEmailUsed(user.email)) {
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
  return newUser.id;
}

export function updateUser(user: TUser): string {
  const potentialUser = isEmailUsed(user.email);
  if (potentialUser && potentialUser.email != user.email) {
    throw new Error('Email is already used');
  } 

  const currentUser = getUserById(user.id);
  if (currentUser) {
    currentUser.name = user.name;
    currentUser.gender = user.gender;
    currentUser.birthdate = user.birthdate;
    currentUser.town = user.town;
    currentUser.avatar = user.avatar;
    currentUser.description = user.description;
    currentUser.email = user.email;
  }
  return user.id;
}

export function authorizeUser(email: string, password: string): TUser | null {
  const user = users.find((user) => user.email === email);
  if (user && user.password === password) {
    return user;
  } else {
    return null;
  }
}

export function getAllUsers(): TUser[] {
  return users;
}

export function getUserById(id: string): TUser | undefined {
  return users.find((user) => user.id === id);
}

export function sortUsersByCreationDate(
  externalUsers?: TUser[],
  selection?: number
): TUser[] {
  let data = externalUsers ? externalUsers : users;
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
      users.filter((user) => {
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

export function filterUsersBySkillType(
  users: TUser[],
  skillSearch: TSkillFilter,
  skillId: string[],
  subCategoryId: string[]
): TUser[] {
  let result = new Set<TUser>();
  if (skillId.length === 0 && subCategoryId.length === 0) {
    result = new Set(users);
  } else {
    if (skillSearch === 'all') {
      users.forEach((user) => {
        if (skillId.includes(user.skill.id)) {
          result.add(user);
        }
        subCategoryId.forEach((subId) => {
          if (user.subcategories.some((sub) => sub.id === subId)) {
            result.add(user);
          }
        });
      });
    } else if (skillSearch === 'teach') {
      users.forEach((user) => {
        if (skillId.includes(user.skill.id)) {
          result.add(user);
        }
      });
    } else if (skillSearch === 'learn') {
      users.forEach((user) => {
        subCategoryId.forEach((subId) => {
          if (user.subcategories.some((sub) => sub.id === subId)) {
            result.add(user);
          }
        });
      });
    }
  }
  return Array.from(result);
}

export function filterUsers(
  gender: TGenderFilter,
  cityIds: string[],
  skillType: TSkillFilter,
  skillIds: string[],
  categoryId: string[]
): TUser[] {
  let result: TUser[] = users;
  if (gender) {
    result = filterUsersByGender(result, gender);
  }
  if (cityIds.length > 0 && result) {
    result = filterUsersByTown(result, cityIds);
  }
  if ((skillIds.length > 0 || categoryId.length > 0) && result) {
    result = filterUsersBySkillType(result, skillType, skillIds, categoryId);
  }
  if (result) {
    result = sortUsersByCreationDate(result, null);
  }
  return result;
}

function isEmailUsed(email: string): TUser | null {
  return users.find((userSearch) => email === userSearch.email);
}
