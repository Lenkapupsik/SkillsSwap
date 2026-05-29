import type { TUser } from '../../shared/lib/types';
import users, {
  registerUser,
  filterUsers,
  updateUser,
  type TGenderFilter,
  type TCategoryFilter,
  authorizeUser,
  sortUsersByLikes,
  sortUsersByCreationDate
} from '../../entities/users/users';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const delayTime = 3000;

export const registerUserApi = (user: TUser) => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      const newUserId = registerUser(user);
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
    delay(delayTime).then(() => {
      const userId = updateUser(user);
      if (userId) {
        resolve(userId);
      } else {
        reject('error');
      }
    });
  });
};

export const authorizeUserApi = (email: string, password: string) => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      const user = authorizeUser(email, password);
      if (user) {
        resolve(user);
      } else {
        reject('error');
      }
    });
  });
};

export const getUsersApi = () => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      if (users) {
        resolve(users);
      } else {
        reject('error');
      }
    });
  });
};

export const getUsersSneakpeekLike = () => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      const users = sortUsersByLikes(null, 3);
      if (users) {
        resolve(users);
      } else {
        reject('error');
      }
    });
  });
};

export const getUsersSneakpeekNew = () => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      const users = sortUsersByCreationDate(null, 3);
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
  skillType: TCategoryFilter,
  skillIds: string[],
  categoryId: string[]
) => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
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
