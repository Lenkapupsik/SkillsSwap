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
  getCurrentUser,
  getAllUsers,
  logoutUser
} from '../../entities/users/users';
import { delay } from '../lib/delay';

const delayTime = 3000;

type filterOptions = {
  gender: TGenderFilter;
  cityIds: string[];
  skillType: TCategoryFilter;
  subcategoryIds: string[];
  categoryIds: string[];
};

export const registerUserApi = (user: TNewUser) => {
  return new Promise<TUser>(() => {
    delay(delayTime).then(() => {
      const newUserId = registerUser(user);
      if (newUserId) return newUserId;
      throw new Error('User not registered');
    });
  });
};

export const updateUserApi = (user: TUser) => {
  return new Promise<TUser>(() => {
    delay(delayTime).then(() => {
      const updatedUser = updateUser(user);
      if (updatedUser) return updatedUser;
      throw new Error('User not updated');
    });
  });
};

export const authorizeUserApi = (data: { email: string; password: string }) => {
  return new Promise<TUser>((resolve, reject) => {
    delay(delayTime).then(() => {
      const user = authorizeUser(data);
      if (user) resolve(user);
      reject('User not authorized');
    });
  });
};

export const getUserApi = () => {
  return new Promise<TUser>(() => {
    delay(delayTime).then(() => {
      const user = getCurrentUser();
      if (user) return users;
      throw new Error('Current User not found');
    });
  });
};

export const logoutUserApi = () => {
  return new Promise<string>((resolve) => {
    delay(delayTime).then(() => {
      logoutUser();
      resolve('success');
    });
  });
};

export const getUsersApi = () => {
  return new Promise<TUser[]>(() => {
    delay(delayTime).then(() => {
      const users = getAllUsers();
      if (users) return users;
      throw new Error('Users not found');
    });
  });
};

export const getUsersSortedByLike = (slice?: number) => {
  return new Promise<TUser[]>(() => {
    delay(delayTime).then(() => {
      const users = sortUsersByLikes(null, slice);
      if (users) return users;
      throw new Error('Users not found');
    });
  });
};

export const getUsersSortedByCreatedAt = (slice?: number) => {
  return new Promise<TUser[]>(() => {
    delay(delayTime).then(() => {
      const users = sortUsersByCreationDate(null, slice);
      if (users) return users;
      throw new Error('Users not found');
    });
  });
};

export const filterUsersApi = (options: filterOptions) => {
  return new Promise<TUser[]>(() => {
    delay(delayTime).then(() => {
      const users = filterUsers(options);
      if (users) return users;
      throw new Error('Users with filters not found');
    });
  });
};
