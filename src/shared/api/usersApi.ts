import type { TNewUser, TUser } from '../../shared/lib/types';
import users, {
  registerUser,
  filterUsers,
  updateUser,
  type TGenderFilter,
  type TCategoryFilter,
  authorizeUser,
  sortUsersByLikes,
  sortUsersByCreationDate,
  getCurrentUser
} from '../../entities/users/users';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const delayTime = 3000;

export const registerUserApi = (user: TNewUser) => {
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
      const updatedUser = updateUser(user);
      if (updatedUser) {
        resolve(updatedUser);
      } else {
        reject('error');
      }
    });
  });
};

export const authorizeUserApi = (data: { email: string; password: string }) => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      const user = authorizeUser(data);
      if (user) {
        resolve(user);
      } else {
        reject('error');
      }
    });
  });
};

export const getUserApi = () => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      const user = getCurrentUser();
      if (user) {
        resolve(user);
      } else {
        reject('error');
      }
    });
  });
};

export const logoutUserApi = () => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      resolve('success');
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
  subcategoryIds: string[],
  categoryIds: string[]
) => {
  return new Promise((resolve, reject) => {
    delay(delayTime).then(() => {
      const users = filterUsers({
        gender,
        cityIds,
        skillType,
        subcategoryIds,
        categoryIds
      });
      if (users) {
        resolve(users);
      } else {
        reject('error');
      }
    });
  });
};
