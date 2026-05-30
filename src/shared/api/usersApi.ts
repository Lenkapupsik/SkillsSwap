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
import { delay } from '../lib/delay';

const delayTime = 3000;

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
  return new Promise<TUser>(() => {
    delay(delayTime).then(() => {
      const user = authorizeUser(data);
      if (user) return user;
      throw new Error('User not authorized');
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
  return new Promise(() => {
    delay(delayTime).then(() => {
      return 'success';
    });
  });
};

export const getUsersApi = () => {
  return new Promise<TUser[]>(() => {
    delay(delayTime).then(() => {
      if (users) return Object.values(users);
      throw new Error('Users not found');
    });
  });
};

export const getUsersSneakpeekLike = () => {
  return new Promise<TUser[]>(() => {
    delay(delayTime).then(() => {
      const users = sortUsersByLikes(null, 3);
      if (users) return users;
      throw new Error('Users not found');
    });
  });
};

export const getUsersSneakpeekNew = () => {
  return new Promise(() => {
    delay(delayTime).then(() => {
      const users = sortUsersByCreationDate(null, 3);
      if (users) return users;
      throw new Error('Users not found');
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
  return new Promise<TUser[]>(() => {
    delay(delayTime).then(() => {
      const users = filterUsers({
        gender,
        cityIds,
        skillType,
        subcategoryIds,
        categoryIds
      });
      if (users) return users;
      throw new Error('Users with filters not found');
    });
  });
};
