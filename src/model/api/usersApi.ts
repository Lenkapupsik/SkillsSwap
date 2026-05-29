import type { TUser } from '../../shared/lib/types';
import users, {
  addUser,
  filterUsers,
  updateUser,
  type TGenderFilter,
  type TSkillFilter
} from '../users/users';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const addUserApi = (user: TUser) => {
  return new Promise((resolve, reject) => {
    delay(3000).then(() => {
      const newUserId = addUser(user);
      if (newUserId) {
        resolve(newUserId);
      } else {
        reject('error');
      }
    });
  });
};

export const updateUserApi = (user: TUser) => {
  return new Promise((resolve, reject) => {
    delay(3000).then(() => {
      const userId = updateUser(user);
      if (userId) {
        resolve(userId);
      } else {
        reject('error');
      }
    });
  });
};

export const getUsersApi = () => {
  return new Promise((resolve, reject) => {
    delay(3000).then(() => {
      if (users) {
        resolve(users);
      } else {
        reject('error');
      }
    });
  });
};

export const filterUsersApi = (
  gender: TGenderFilter,
  cityIds: string[],
  skillType: TSkillFilter,
  skillIds: string[],
  categoryId: string[]
) => {
  return new Promise((resolve, reject) => {
    delay(3000).then(() => {
      const users = filterUsers(
        gender,
        cityIds,
        skillType,
        skillIds,
        categoryId
      );
      if (users) {
        resolve(users);
      } else {
        reject('error');
      }
    });
  });
};
