import mockUsers from '../../../public/db/users.json';
import { getSubcategoryById } from '../subCategories/subCategories';
import { getSkillById } from '../skills/skills';
import { getTownById } from '../towns/towns';
import type { TUser } from '../../shared/lib/types';

type TSkillSearch = 'all' | 'canTeach' | 'wishToLearn';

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

export function addUser(user: TUser): void {
  users.push(user);
}

export function updateUser(user: TUser): void {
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
}

export function getAllUsers(): TUser[] {
  return users;
}

export function getUserById(id: string): TUser | undefined {
  return users.find((user) => user.id === id);
}

export function sortUsersByCreationDate(users: TUser[]): TUser[] {
  return users.sort(function (a, b) {
    if (a.createdAt > b.createdAt) {
      return -1;
    }
  });
}

export function sortUsersByLikes(users: TUser[]): TUser[] {
  return users.sort(function (a, b) {
    if (a.likes.length > b.likes.length) {
      return -1;
    }
  });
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

export function filterUsersBySearchType(
  users: TUser[],
  skillSearch: TSkillSearch,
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
    } else if (skillSearch === 'canTeach') {
      users.forEach((user) => {
        if (skillId.includes(user.skill.id)) {
          result.add(user);
        }
      });
    } else if (skillSearch === 'wishToLearn') {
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
